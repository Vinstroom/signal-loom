/**
 * Loads and validates the payload transform configuration.
 */
interface PayloadTransformConfig {
  transforms: { [inputType: string]: string | ((payload: any) => any) };
  inputTypes: string[];
}

export class PayloadTransformConfigLoader {
  private config: PayloadTransformConfig;

  constructor(private configPath: string) {
    this.config = this.loadConfig(configPath);
    this.validateConfig(this.config);
  }

  /**
   * Loads the configuration from the given path.
   */
  private loadConfig(path: string): PayloadTransformConfig {
    // Implement loading the config JSON/YAML/TOML file here
    // Return the parsed config
  }

  /**
   * Validates the loaded config and throws an error if invalid.
   */
  private validateConfig(config: PayloadTransformConfig): void {
    if (!config.transforms || !config.inputTypes) {
      throw new Error('Invalid payload transform config');
    }
    if (!Object.keys(config.transforms).length || !config.inputTypes.length) {
      throw new Error('Transforms and inputTypes must not be empty');
    }
  }

  /**
   * Returns the loaded and validated config.
   */
  getConfig(): PayloadTransformConfig {
    return this.config;
  }
}
```
