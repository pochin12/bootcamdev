export abstract class CountryStrategy {
    protected countryCode: string;
    protected config: CountryConfig;

    constructor(countryCode: string, config: CountryConfig) {
        this.countryCode = countryCode;
        this.config = config;
    }
}