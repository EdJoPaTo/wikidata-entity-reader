import { deepStrictEqual, strictEqual } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import type { Entity } from "wikibase-sdk";

import { WikibaseEntityReader } from "./index.ts";

const entityCat = JSON.parse(readFileSync("test/cat.json", "utf8")) as Entity;
const entityHuman = JSON.parse(readFileSync("test/human.json", "utf8")) as Entity;

const minimalEntity = {
	type: "item",
	id: "Q2",
} as const satisfies Entity;

await test("qNumber", () => {
	const reader = new WikibaseEntityReader(entityHuman);
	strictEqual(reader.qNumber(), "Q5");
});

await test("label with default lang en", () => {
	const reader = new WikibaseEntityReader(entityHuman);
	strictEqual(reader.label(), "human");
});

await test("label with lang by argument", () => {
	const reader = new WikibaseEntityReader(entityHuman);
	strictEqual(reader.label("de"), "Mensch");
});

await test("label with lang by constructor", () => {
	const reader = new WikibaseEntityReader(entityHuman, "de");
	strictEqual(reader.label(), "Mensch");
});

await test("label not existing", () => {
	const reader = new WikibaseEntityReader(entityHuman);
	strictEqual(reader.label("undefined language"), "Q5");
});

await test("label of mul default language", () => {
	const reader = new WikibaseEntityReader(entityCat);
	strictEqual(reader.label("undefined language"), "Felis catus");
});

await test("label with country lang falls back base lang", () => {
	const reader = new WikibaseEntityReader(entityHuman);
	strictEqual(reader.label("de-somewhere"), "Mensch");
});

await test("label from item without labels", () => {
	const reader = new WikibaseEntityReader(minimalEntity);
	strictEqual(reader.label(), "Q2");
});

await test("description with default lang en", () => {
	const reader = new WikibaseEntityReader(entityHuman);
	strictEqual(
		reader.description(),
		"any single member of Homo sapiens, unique extant species of the genus Homo",
	);
});

await test("description with lang by argument", () => {
	const reader = new WikibaseEntityReader(entityHuman);
	strictEqual(reader.description("de"), "höheres Säugetier aus der Ordnung der Primaten");
});

await test("description with lang by constructor", () => {
	const reader = new WikibaseEntityReader(entityHuman, "de");
	strictEqual(reader.description(), "höheres Säugetier aus der Ordnung der Primaten");
});

await test("description not existing", () => {
	const reader = new WikibaseEntityReader(entityHuman);
	strictEqual(reader.description("undefined language"), undefined);
});

await test("description with country lang falls back base lang", () => {
	const reader = new WikibaseEntityReader(entityHuman);
	strictEqual(reader.description("de-somewhere"), "höheres Säugetier aus der Ordnung der Primaten");
});

await test("description from item without descriptions", () => {
	const reader = new WikibaseEntityReader(minimalEntity);
	strictEqual(reader.description(), undefined);
});

await test("aliases with default lang en", () => {
	const reader = new WikibaseEntityReader(entityHuman);
	deepStrictEqual(reader.aliases(), [
		"human being",
		"people",
		"nonfictional human",
		"non-fictional human",
		"individual Homo sapiens",
		"modern human",
		"person",
	]);
});

await test("aliases with lang by argument", () => {
	const reader = new WikibaseEntityReader(entityHuman);
	deepStrictEqual(reader.aliases("de"), ["Person", "Personen", "Menschen"]);
});

await test("aliases with lang by constructor", () => {
	const reader = new WikibaseEntityReader(entityHuman, "de");
	deepStrictEqual(reader.aliases(), ["Person", "Personen", "Menschen"]);
});

await test("aliases of mul default language", () => {
	const reader = new WikibaseEntityReader(entityHuman);
	deepStrictEqual(reader.aliases("undefined language"), ["Homo sapiens", "Homo sapiens sapiens"]);
});

await test("aliases from item without aliases", () => {
	const reader = new WikibaseEntityReader(minimalEntity);
	deepStrictEqual(reader.aliases(), []);
});

await test("url", () => {
	const reader = new WikibaseEntityReader(entityHuman);
	// oxlint-disable-next-line no-deprecated
	strictEqual(reader.url(), "https://www.wikidata.org/wiki/Q5");
});

await test("allSitelinks", () => {
	const reader = new WikibaseEntityReader(entityHuman);
	// oxlint-disable-next-line no-array-sort -- its fine here and toSorted requires a newer es target
	deepStrictEqual(reader.allSitelinks().sort(), [
		"abstractwiki",
		"abwiki",
		"acewiki",
		"afwiki",
		"alswiki",
		"amwiki",
		"anpwiki",
		"anwiki",
		"arcwiki",
		"arwiki",
		"arwikiquote",
		"arywiki",
		"arzwiki",
		"astwiki",
		"aswiki",
		"atjwiki",
		"avwiki",
		"awawiki",
		"aywiki",
		"azbwiki",
		"azwiki",
		"azwikiquote",
		"banwiki",
		"barwiki",
		"bat_smgwiki",
		"bawiki",
		"bbcwiki",
		"bclwiki",
		"bdrwiki",
		"be_x_oldwiki",
		"bewiki",
		"bewikisource",
		"bewwiki",
		"bgwiki",
		"bhwiki",
		"bjnwiki",
		"bnwiki",
		"bnwikiquote",
		"bowiki",
		"brwiki",
		"bswiki",
		"bswikiquote",
		"btmwiki",
		"bugwiki",
		"bxrwiki",
		"cawiki",
		"cdowiki",
		"cebwiki",
		"cewiki",
		"ckbwiki",
		"commonswiki",
		"cowiki",
		"cswiki",
		"cswikiquote",
		"cuwiki",
		"cvwiki",
		"cywiki",
		"dagwiki",
		"dawiki",
		"dewiki",
		"dewikiquote",
		"dewikisource",
		"diqwiki",
		"dtywiki",
		"elwiki",
		"elwikiquote",
		"enwiki",
		"enwikiquote",
		"eowiki",
		"eowikinews",
		"eowikiquote",
		"eswiki",
		"eswikiquote",
		"etwiki",
		"etwikiquote",
		"euwiki",
		"fawiki",
		"fawikiquote",
		"fiu_vrowiki",
		"fiwiki",
		"fiwikiquote",
		"fowiki",
		"frrwiki",
		"frwiki",
		"furwiki",
		"fywiki",
		"ganwiki",
		"gawiki",
		"gcrwiki",
		"gdwiki",
		"glkwiki",
		"glwiki",
		"glwikiquote",
		"gnwiki",
		"guwiki",
		"hakwiki",
		"hawiki",
		"hewiki",
		"hewikiquote",
		"hifwiki",
		"hiwiki",
		"hiwikiquote",
		"hrwiki",
		"hrwikiquote",
		"htwiki",
		"huwiki",
		"huwikiquote",
		"hywiki",
		"hywikiquote",
		"iawiki",
		"ibawiki",
		"idwiki",
		"igwiki",
		"ilowiki",
		"inhwiki",
		"iowiki",
		"iswiki",
		"itwiki",
		"itwikiquote",
		"iuwiki",
		"jamwiki",
		"jawiki",
		"jbowiki",
		"jvwiki",
		"kaawiki",
		"kabwiki",
		"kajwiki",
		"kawiki",
		"kcgwiki",
		"kgewiki",
		"kgwiki",
		"kkwiki",
		"kmwiki",
		"kncwiki",
		"knwiki",
		"koiwiki",
		"kowiki",
		"kowikiquote",
		"kshwiki",
		"kswiki",
		"kuwiki",
		"kvwiki",
		"kwwiki",
		"kywiki",
		"lawiki",
		"lawikiquote",
		"lbewiki",
		"lezwiki",
		"lfnwiki",
		"lgwiki",
		"lijwiki",
		"liwiki",
		"lldwiki",
		"lmowiki",
		"lnwiki",
		"lowiki",
		"ltgwiki",
		"ltwiki",
		"ltwikiquote",
		"lvwiki",
		"madwiki",
		"magwiki",
		"maiwiki",
		"map_bmswiki",
		"mdfwiki",
		"mgwiki",
		"mhrwiki",
		"minwiki",
		"mkwiki",
		"mlwiki",
		"mniwiki",
		"mnwiki",
		"mrwiki",
		"mswiki",
		"mtwiki",
		"mwlwiki",
		"myvwiki",
		"mywiki",
		"mznwiki",
		"nahwiki",
		"nds_nlwiki",
		"ndswiki",
		"newiki",
		"newwiki",
		"nlwiki",
		"nlwikiquote",
		"nnwiki",
		"nnwikiquote",
		"nowiki",
		"ocwiki",
		"omwiki",
		"orwiki",
		"oswiki",
		"pamwiki",
		"papwiki",
		"pawiki",
		"piwiki",
		"plwiki",
		"plwikiquote",
		"pmswiki",
		"pnbwiki",
		"pswiki",
		"ptwiki",
		"quwiki",
		"rkiwiki",
		"rmwiki",
		"rmywiki",
		"roa_rupwiki",
		"rowiki",
		"ruwiki",
		"ruwikinews",
		"ruwikiquote",
		"sahwiki",
		"satwiki",
		"sawiki",
		"scnwiki",
		"scowiki",
		"sdwiki",
		"sewiki",
		"shiwiki",
		"shwiki",
		"simplewiki",
		"siwiki",
		"skwiki",
		"skwikiquote",
		"slwiki",
		"slwikiquote",
		"snwiki",
		"sowiki",
		"specieswiki",
		"sqwiki",
		"srwiki",
		"srwikiquote",
		"suwiki",
		"svwiki",
		"swwiki",
		"szlwiki",
		"szywiki",
		"tawiki",
		"tawikiquote",
		"taywiki",
		"tewiki",
		"tgwiki",
		"thwiki",
		"thwikiquote",
		"tkwiki",
		"tlwiki",
		"tlywiki",
		"tokwiki",
		"trwiki",
		"trwikiquote",
		"tswiki",
		"ttwiki",
		"tumwiki",
		"twwiki",
		"ugwiki",
		"ukwiki",
		"ukwikiquote",
		"urwiki",
		"uzwiki",
		"uzwikiquote",
		"vepwiki",
		"viwiki",
		"viwikiquote",
		"vlswiki",
		"warwiki",
		"wawiki",
		"wuuwiki",
		"xhwiki",
		"xmfwiki",
		"yiwiki",
		"yowiki",
		"zawiki",
		"zh_classicalwiki",
		"zh_min_nanwiki",
		"zh_yuewiki",
		"zhwiki",
		"zhwikinews",
		"zhwikiquote",
		"zuwiki",
	]);
});

await test("allSitelinks on entity without sitelinks", () => {
	const reader = new WikibaseEntityReader(minimalEntity);
	deepStrictEqual(reader.allSitelinks(), []);
});

await test("allSitelinksinLang with default lang en", () => {
	const reader = new WikibaseEntityReader(entityHuman);
	deepStrictEqual(reader.allSitelinksInLang(), [
		"enwikiquote",
		"enwiki",
		"commonswiki",
		"specieswiki",
		"abstractwiki",
	]);
});

await test("allSitelinksinLang with lang by argument", () => {
	const reader = new WikibaseEntityReader(entityHuman);
	deepStrictEqual(reader.allSitelinksInLang("ru"), ["ruwiki", "ruwikiquote", "ruwikinews"]);
});

await test("allSitelinksinLang with lang by constructor", () => {
	const reader = new WikibaseEntityReader(entityHuman, "ru");
	deepStrictEqual(reader.allSitelinksInLang(), ["ruwiki", "ruwikiquote", "ruwikinews"]);
});

await test("sitelinkUrl", () => {
	const reader = new WikibaseEntityReader(entityHuman);
	strictEqual(reader.sitelinkUrl("dewiki"), "https://de.wikipedia.org/wiki/Mensch");
});

await test("sitelinkUrl not existing", () => {
	const reader = new WikibaseEntityReader(entityHuman);
	// @ts-expect-error undefined site
	strictEqual(reader.sitelinkUrl("undefined site"), undefined);
});

await test("sitelinkUrl from item without sitelinks", () => {
	const reader = new WikibaseEntityReader(minimalEntity);
	strictEqual(reader.sitelinkUrl("dewiki"), undefined);
});

await test("allClaims", () => {
	const reader = new WikibaseEntityReader(entityHuman);
	deepStrictEqual(reader.allClaims(), [
		"P527",
		"P1552",
		"P361",
		"P1424",
		"P1245",
		"P910",
		"P1343",
		"P1963",
		"P227",
		"P1417",
		"P3222",
		"P3417",
		"P949",
		"P3827",
		"P373",
		"P2579",
		"P1051",
		"P2283",
		"P1225",
		"P2581",
		"P4733",
		"P4613",
		"P5008",
		"P2521",
		"P3321",
		"P5198",
		"P1889",
		"P5869",
		"P279",
		"P3241",
		"P5247",
		"P5555",
		"P6573",
		"P6900",
		"P1296",
		"P7033",
		"P7007",
		"P486",
		"P672",
		"P7497",
		"P7703",
		"P7314",
		"P3916",
		"P8408",
		"P443",
		"P1256",
		"P3553",
		"P6839",
		"P1709",
		"P8512",
		"P7807",
		"P2892",
		"P1748",
		"P5806",
		"P268",
		"P7329",
		"P8785",
		"P8885",
		"P8895",
		"P8168",
		"P129",
		"P1036",
		"P4212",
		"P1344",
		"P9084",
		"P10283",
		"P8419",
		"P4527",
		"P8313",
		"P8972",
		"P8814",
		"P691",
		"P10757",
		"P2184",
		"P10565",
		"P5034",
		"P2163",
		"P6262",
		"P1114",
		"P5337",
		"P8189",
		"P9495",
		"P10376",
		"P461",
		"P11955",
		"P3911",
		"P2347",
		"P6058",
		"P12385",
		"P18",
		"P31",
		"P1269",
		"P646",
		"P12596",
		"P1034",
		"P7775",
		"P12800",
		"P989",
		"P11493",
		"P9272",
		"P13176",
		"P13591",
		"P181",
		"P6385",
		"P11924",
		"P12861",
		"P13750",
		"P13772",
		"P9322",
		"P14541",
		"P14470",
		"P6771",
		"P7284",
		"P2263",
		"P9162",
		"P14924",
		"P8979",
	]);
});

await test("allClaims on entity without claims", () => {
	const reader = new WikibaseEntityReader(minimalEntity);
	deepStrictEqual(reader.allClaims(), []);
});

await test("claimStringDataValues", () => {
	const reader = new WikibaseEntityReader(entityHuman);
	deepStrictEqual(reader.claimStringDataValues("P18"), ["Akha cropped hires.JPG"]);
});

await test("claim not existing", () => {
	const reader = new WikibaseEntityReader(entityHuman);
	// @ts-expect-error not a PropertyId
	deepStrictEqual(reader.claim("unknown claim"), []);
});

await test("claim from item without claims", () => {
	const reader = new WikibaseEntityReader(minimalEntity);
	// @ts-expect-error not a PropertyId
	deepStrictEqual(reader.claim("unknown claim"), []);
});

await test("images", () => {
	const reader = new WikibaseEntityReader(entityHuman);
	deepStrictEqual(reader.imageUrls(), [
		"https://commons.wikimedia.org/wiki/Special:FilePath/Akha%20cropped%20hires.JPG",
	]);
});

await test("images with width", () => {
	const reader = new WikibaseEntityReader(entityHuman);
	deepStrictEqual(reader.imageUrls(42), [
		"https://commons.wikimedia.org/wiki/Special:FilePath/Akha%20cropped%20hires.JPG?width=42",
	]);
});

await test("unicodeChars", () => {
	const reader = new WikibaseEntityReader(entityCat);
	deepStrictEqual(reader.unicodeChars(), ["🐈", "🐱"]);
});
