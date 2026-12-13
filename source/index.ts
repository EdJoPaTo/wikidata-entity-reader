import {
	type Claim,
	type Entity,
	type EntityId,
	getImageUrl,
	getSitelinkData,
	getSitelinkUrl,
	type PropertyId,
	type Site,
	type SnakDataValue,
	truthyPropertyClaims,
} from "wikibase-sdk";

export class WikibaseEntityReader {
	public readonly entity: Readonly<Entity>;

	private readonly defaultLanguageCode: string;

	constructor(
		// oxlint-disable-next-line typescript/prefer-readonly-parameter-types
		entity: Readonly<Entity>,
		/** LanguageCode which is used as a fallback. Defaults to 'en'. */
		defaultLanguageCode = "en",
	) {
		this.entity = entity;
		this.defaultLanguageCode = defaultLanguageCode;
	}

	/** Returns the id / Q-Number of the entity */
	id(): EntityId {
		return this.entity.id;
	}

	/**
	 * Returns the id / Q-Number of the entity
	 *
	 * @deprecated Use id() instead.
	 */
	qNumber(): EntityId {
		return this.entity.id;
	}

	/** Returns the label in the given languageCode (or the default one from the constructor) */
	label(languageCode = this.defaultLanguageCode): string {
		if (!("labels" in this.entity)) {
			return this.entity.id;
		}

		return (
			this.entity.labels[languageCode]?.value ??
			this.entity.labels[baseLanguageCode(languageCode)]?.value ??
			this.entity.labels["mul"]?.value ??
			this.entity.id
		);
	}

	/** Returns the description in the given languageCode (or the default one from the constructor) */
	description(languageCode = this.defaultLanguageCode): string | undefined {
		if (!("descriptions" in this.entity)) {
			return undefined;
		}

		return (
			this.entity.descriptions[languageCode]?.value ??
			this.entity.descriptions[baseLanguageCode(languageCode)]?.value
		);
	}

	aliases(languageCode = this.defaultLanguageCode): readonly string[] {
		if (!("aliases" in this.entity)) {
			return [];
		}

		return (
			this.entity.aliases[languageCode] ??
			this.entity.aliases[baseLanguageCode(languageCode)] ??
			this.entity.aliases["mul"] ??
			[]
		).map((o) => o.value);
	}

	/**
	 * Returns the url of the entity a user would like to use
	 *
	 * @deprecated Specific to wikidata while other things are generic to Wikibase.
	 * Use `getSitelinkUrl({ site: 'wikidata', title: id })`
	 */
	url(): string {
		return `https://www.wikidata.org/wiki/${this.entity.id}`;
	}

	allSitelinks(): Site[] {
		if (!("sitelinks" in this.entity)) {
			return [];
		}

		return typedKeys(this.entity.sitelinks ?? {});
	}

	allSitelinksInLang(languageCode = this.defaultLanguageCode): Site[] {
		return this.allSitelinks().filter((o) => getSitelinkData(o).lang === languageCode);
	}

	sitelinkUrl(site: Site): string | undefined {
		if (!("sitelinks" in this.entity)) {
			return undefined;
		}

		const title = this.entity.sitelinks?.[site]?.title;
		if (!title) {
			return undefined;
		}

		return getSitelinkUrl({ site, title });
	}

	/** Returns all PropertyIds of claims the entity has */
	allClaims(): PropertyId[] {
		if (!("claims" in this.entity)) {
			return [];
		}

		return typedKeys(this.entity.claims ?? {});
	}

	/**
	 * Returns the array of information for the requested claim.
	 *
	 * @param truthy Prefer truthy claims, the ones with the best rank (first preferred, then normal).
	 */
	claim(claim: PropertyId, truthy = true): ReadonlyArray<Readonly<Claim>> {
		if (!("claims" in this.entity)) {
			return [];
		}

		const claims = this.entity.claims?.[claim] ?? [];
		if (truthy) {
			return truthyPropertyClaims([...claims]);
		}

		return claims;
	}

	claimDataValues(claim: PropertyId, truthy = true): ReadonlyArray<Readonly<SnakDataValue>> {
		return this.claim(claim, truthy)
			.map((o) => o.mainsnak)
			.filter((o) => o.snaktype === "value")
			.map((o) => o.datavalue);
	}

	claimStringDataValues(claim: PropertyId, truthy = true): readonly string[] {
		return this.claimDataValues(claim, truthy)
			.filter((o) => o.type === "string")
			.map((o) => o.value);
	}

	/** Returns the full image urls of the entity. Optional with the requested width. */
	imageUrls(width?: number, truthy = true): readonly string[] {
		return this.claimStringDataValues("P18", truthy)
			.map((filename) => getImageUrl(filename, width))
			.map((url) => encodeURI(url));
	}

	unicodeChars(truthy = true): readonly string[] {
		return this.claimStringDataValues("P487", truthy);
	}
}

function typedKeys<K extends keyof any>(record: Readonly<Partial<Record<K, unknown>>>): K[] {
	// oxlint-disable-next-line typescript/no-unsafe-type-assertion
	return Object.keys(record) as K[];
}

function baseLanguageCode(languageCode: string): string {
	// oxlint-disable-next-line typescript/no-non-null-assertion
	return languageCode.split("-")[0]!;
}
