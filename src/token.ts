import {createHighlighterCore} from 'shiki/core';
import {createOnigurumaEngine} from 'shiki/engine/oniguruma';
import javascript from 'shiki/langs/javascript.mjs';
import css from 'shiki/langs/css.mjs';
import htm from 'shiki/langs/html.mjs';
import json from 'shiki/langs/json.mjs';
import vue from 'shiki/langs/vue.mjs';
import loadWasm from 'shiki/wasm';
import {isUnderscore} from '@bhsd/cm-util';
import type {Config} from 'wikiparser-node';
import type {HighlighterCore, ThemeRegistrationRaw, LanguageRegistration} from 'shiki/core';
import type {IRawRule} from './wikitext.tmLanguage.js';

const refTags = new Set([
		'indicator',
		'poem',
		'ref',
		'tab',
		'tabs',
		'poll',
		'seo',
		'langconvert',
		'phonos',
		'inputbox',
		'references',
		'choose',
		'translate',
		'tvar',
	]),
	jsonTags = new Set(['templatedata', 'mapframe', 'maplink']);

const defineGrammar = (rule: IRawRule, options: string[], key: 'match' | 'begin' = 'match'): void => {
	for (let i = 1; i < 10; i++) {
		if ((rule[key] as string).includes(`$${i}`)) {
			Object.assign(rule, {
				[key]: (rule[key] as string).replace(`$${i}`, () => options.join('|')),
			});
			break;
		}
	}
};

const defineExtGrammar = (wikixml: IRawRule, rule: string, options: string[]): void => {
	if (options.length === 0) {
		Object.assign(wikixml, {patterns: wikixml.patterns!.filter(({include}) => include !== `#${rule}`)});
	} else {
		defineGrammar(wikixml.repository![rule]!, options, 'begin');
	}
};

export default async (
	grammar: LanguageRegistration,
	parserConfig: Config,
	themes: ThemeRegistrationRaw[] = [],
): Promise<HighlighterCore> => {
	const wikitext = structuredClone(grammar),
		{repository, patterns} = wikitext,
		magicWords = repository['magic-words']!.repository!,
		variables = magicWords['variables']!,
		parserFunctions = magicWords['parser-function']!.patterns!,
		behaviorSwitches = repository['behavior-switches']!.patterns!,
		link = repository['wiki-link']!.repository!,
		plainLink = link['internal-link']!,
		imageParameter = repository['image-parameter']!.patterns!,
		wikixml = repository['wikixml']!,
		htmlTag = repository['html']!.patterns!,
		{
			doubleUnderscore,
			redirection,
			parserFunction,
			functionHook,
			variable,
			nsid,
			protocol,
			ext,
			html,
			img,
			variants,
		} = parserConfig,
		namespaces = Object.keys(nsid).filter(ns => ns !== '')
			.map(ns => ns.replaceAll(' ', '[_ ]')),
		[p0, p1, ...p2] = parserFunction,
		isLatestSchema = 'functionHook' in parserConfig,
		insensitive = Object.keys(p0).filter(s => !s.startsWith('#')),
		sensitive = Object.keys(p1).filter(s => !s.startsWith('#')),
		imgKeys = Object.keys(img),
		imgVars = imgKeys.filter(s => s.startsWith('$1')),
		protocols = [protocol, '//'];
	for (let i = 0; i < 2; i++) {
		if (doubleUnderscore[i]!.length === 0) {
			doubleUnderscore[i] = Object.keys(doubleUnderscore[i + 2]!);
		}
	}
	defineGrammar(repository['redirect']!, redirection);
	defineGrammar(repository['redirect']!, namespaces);
	defineGrammar(wikixml.repository!['self-closed-tags']!, ext);
	defineExtGrammar(wikixml, 'ref', ext.filter(tag => refTags.has(tag)));
	defineExtGrammar(wikixml, 'json', ext.filter(tag => jsonTags.has(tag)));
	defineExtGrammar(wikixml, 'gallery', ext.filter(tag => tag === 'gallery'));
	defineExtGrammar(
		wikixml,
		'nowiki',
		ext.filter(tag => !refTags.has(tag) && !jsonTags.has(tag) && tag !== 'gallery'),
	);
	defineGrammar(htmlTag[0]!, html.flat(), 'begin');
	defineGrammar(htmlTag[1]!, html.flat(), 'begin');
	// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
	defineGrammar(variables, variable ? insensitive.filter(s => variable.includes(p0[s]!)) : insensitive);
	// eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
	defineGrammar(variables, variable ? sensitive.filter(s => variable.includes(p1[s]!)) : sensitive);
	defineGrammar(
		parserFunctions[0]!,
		[
			isLatestSchema ? insensitive.filter(s => functionHook.includes(p0[s]!)) : insensitive,
			p2,
		].flat(2),
		'begin',
	);
	defineGrammar(
		parserFunctions[1]!,
		isLatestSchema ? sensitive.filter(s => functionHook.includes(p1[s]!)) : sensitive,
		'begin',
	);
	defineGrammar(repository['template']!, namespaces, 'begin');
	defineGrammar(behaviorSwitches[0]!, doubleUnderscore[0].filter(isUnderscore));
	defineGrammar(behaviorSwitches[1]!, doubleUnderscore[1].filter(isUnderscore));
	defineGrammar(
		link['file-link']!,
		Object.entries(nsid).filter(([, v]) => v === 6)
			.map(([k]) => k.replaceAll(' ', '[_ ]')),
		'begin',
	);
	defineGrammar(imageParameter[0]!, imgKeys.filter(s => !s.includes('$1')));
	defineGrammar(
		imageParameter[0]!,
		imgKeys.filter(s => s.endsWith('$1')).map(s => s.slice(0, -2)),
	);
	defineGrammar(
		imageParameter[1]!,
		imgVars.filter(s => img[s] === 'width').map(s => s.slice(2)),
	);
	defineGrammar(
		imageParameter[2]!,
		imgVars.filter(s => img[s] !== 'width').map(s => s.slice(2)),
	);
	defineGrammar(plainLink, protocols, 'begin');
	defineGrammar(plainLink, namespaces, 'begin');
	defineGrammar(repository['external-link']!, protocols);
	if (variants.length === 0) {
		Object.assign(wikitext, {patterns: patterns.filter(({include}) => include !== '#convert')});
	} else {
		defineGrammar(repository['convert']!.patterns![0]!, variants);
	}
	return createHighlighterCore({
		langs: [
			wikitext,
			javascript,
			css,
			htm,
			json,
		],
		themes,
		engine: createOnigurumaEngine(loadWasm),
	});
};

export const getVueHighlighter = (themes: ThemeRegistrationRaw[]): Promise<HighlighterCore> => createHighlighterCore({
	langs: [vue],
	themes,
	engine: createOnigurumaEngine(loadWasm),
});
