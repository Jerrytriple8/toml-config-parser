# TOML Config Parser CLI

A powerful command-line tool for parsing, validating, and manipulating TOML configuration files.

## Features

- 🔍 Parse and validate TOML files
- 🔄 Convert TOML to JSON and vice versa
- 📝 Query specific values using dot notation
- ✏️ Update values in TOML files
- 🎨 Pretty-print TOML with syntax highlighting
- 📊 Merge multiple TOML files
- ✅ Validate TOML syntax with detailed error messages

## Installation

```bash
npm install -g toml-config-parser
```

Or use directly with npx:

```bash
npx toml-config-parser parse config.toml
```

## Usage

### Parse and validate a TOML file

```bash
toml-parser parse config.toml
```

### Convert TOML to JSON

```bash
toml-parser to-json config.toml > config.json
```

### Convert JSON to TOML

```bash
toml-parser from-json config.json > config.toml
```

### Query a specific value

```bash
toml-parser get config.toml database.host
# Output: localhost
```

### Update a value

```bash
toml-parser set config.toml database.port 5432
```

### Merge multiple TOML files

```bash
toml-parser merge base.toml override.toml > merged.toml
```

### Pretty-print with syntax highlighting

```bash
toml-parser format config.toml
```

## Examples

### Example TOML file

```toml
[database]
host = "localhost"
port = 5432
username = "admin"

[server]
host = "0.0.0.0"
port = 8080
debug = true

[[workers]]
name = "worker1"
threads = 4

[[workers]]
name = "worker2"
threads = 8
```

### Query nested values

```bash
toml-parser get config.toml server.port
# Output: 8080

toml-parser get config.toml workers.0.name
# Output: worker1
```

### Validate syntax

```bash
toml-parser validate config.toml
# Output: ✓ Valid TOML syntax
```

## Options

- `--output, -o`: Output file path (default: stdout)
- `--pretty, -p`: Pretty-print output
- `--color`: Enable colored output
- `--no-color`: Disable colored output

## License

MIT
