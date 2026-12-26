
## Development

Edit src, keep the plugin ID stable and never commit vault data or credentials. Run npm ci, npm run build and npm test. Deploy only the release files with npm run deploy:local when a target vault is configured. Keep release versions synchronized and use numeric tags without a v prefix.
