<p align="center">
  <img src="assets/concept-indexer-header.jpg" alt="Concept Indexer" width="100%">
</p>

# Concept Indexer

Mechanical concept indexer for Obsidian.

Concept Indexer searches for a concept across your Markdown vault, creates wikilinks, generates master pages with contextual references, and maintains a global concept index.

## What's New in v2.2.0

- Added Merge Indexes mode.
- Merge multiple master indexes into a single index.
- Remove duplicate references while preserving excerpts.
- Support merging indexes from different folders.
- Added individual and global folder collapse controls.
- Highlight folders containing selected indexes.
- Preserve original indexes and documents.


## Recent Bug Fixes

### Whole-Word Matching (v2.1.5)

- Fixed an issue where concepts were matched inside other words.
- Search, wikilink generation, and reference generation now respect Unicode word boundaries.
- Matching remains case-insensitive and supports punctuation and Markdown formatting.
- Previously generated incorrect links are not automatically corrected.

### Cross-Reference Analysis

- Fixed an issue where master pages with ` + ` in their filenames were excluded from cross-reference analysis, including indexes created from multiple folders.
- Master pages are now identified by their Markdown structure rather than their filenames. Existing cross-reference indexes and the global concept index remain excluded.
- Existing master pages do not need to be renamed or regenerated.

## What's New in v2.1.0

### Search Scope

- The search scope panel collapses automatically when **Search** is clicked, while preserving the selected folders.

### Index Destination

- Master pages are always saved in the configured master pages folder, regardless of which folders are searched.
- Searching within a folder no longer creates an additional index destination folder inside that source folder.

## What's New in v2.0

Concept Indexer v2.0 introduces cross-reference analysis, safer document processing, and a complete maintenance system for managing changes to your Obsidian vault.

### Cross-Reference Analysis

- Discover relationships between two or more indexed concepts.
- Identify documents and content blocks shared by multiple master pages.
- Generate dedicated cross-reference indexes with direct links to related content.
- Automatically link cross-reference indexes from their associated master pages.

### Advanced Indexing

- Choose between **Expand** and **Synchronize** modes when updating master pages.
- Process multiple folders together or independently.
- Create and maintain master pages and a global index in the configured destination folder.
- Preserve protected Markdown content, including code blocks and existing links.

### Change Tracking and Safe Cleanup

- Track wikilinks, hashtags, and block identifiers created or used by the plugin.
- Analyze recorded modifications and identify shared or protected references.
- Preview cleanup operations before modifying documents.
- Remove plugin-generated elements safely while preserving existing and shared content.
- Maintain backups of the change registry during cleanup.

### Improved User Experience

- Multilingual interface supporting eight languages.
- Persistent search scope and processing preferences.
- Progress indicators for searches and processing operations.
- Detailed processing summaries.
- Direct access to the online user manual from plugin settings.

### Documentation

A new illustrated user manual covers all major features, configuration options, indexing workflows, cross-references, and maintenance tools.

**[Read the User Manual (English / Español)](https://corrosionlabs.github.io/documentation/concept-indexer-v2/)**

## Features

- Search concepts across the entire vault or selected folders
- Process folders together or separately
- Create wikilinks automatically
- Generate master pages for concepts
- Create a global concept index
- Add optional hashtags
- Create direct links to headings and block references
- Show contextual excerpts for each reference
- Ignore selected folders
- Persistent settings
- Multilingual interface

## Languages

- English
- Español
- Français
- Deutsch
- Português (Brasil)
- Polski
- 日本語
- 简体中文

## Installation

### Manual installation

1. Download the latest release.
2. Copy the plugin folder to:

```text
<your-vault>/.obsidian/plugins/concept-indexer/
```

3. Make sure the folder contains:

```text
main.js
manifest.json
```

4. Restart Obsidian or reload the plugins.
5. Enable **Concept Indexer** in:

```text
Settings → Community plugins
```

## Usage

1. Open Concept Indexer from the ribbon.
2. Enter a concept or select text in a note and use **Use selection**.
3. Choose the search scope.
4. Click **Search**.
5. Review the results.
6. Select the desired processing options.
7. Click **Process concept**.

## Processing options

### Wikilinks

Converts matching concept references into Obsidian wikilinks.

### Master page

Creates or updates a master page containing links to every note where the concept appears.

References can point directly to:

- headings;
- stable block references.

Context excerpts are included when available.

### Hashtag

Optionally adds a normalized hashtag to matching notes.

## Global concept index

Concept Indexer maintains a compact global index linking processed concepts to their master pages.

Default file:

```text
Concept Index.md
```

Default master folder:

```text
Concept Indexer/
```

Both can be changed in the plugin settings. The master pages folder is used regardless of the selected search scope.

## AI-friendly workflow

Concept Indexer can also help prepare your vault for later AI-assisted analysis.

By creating master pages and global concept indexes, it groups references to the same topic in a predictable structure. This allows AI tools, local models, scripts, or external processing pipelines to work from curated thematic entry points instead of repeatedly scanning the entire vault.

In large vaults, this can reduce the amount of content that needs to be processed and make topic-based analysis more efficient, focused, and reproducible.

## Settings

You can configure:

- interface language;
- master pages folder;
- global index filename;
- ignored folders.

## Privacy

Concept Indexer works locally inside your Obsidian vault.

It does not use:

- AI services;
- external APIs;
- cloud processing;
- telemetry.

## License

Concept Indexer is distributed under the **Corrosion Labs Source-Available Non-Commercial License**.

The software is free to use. Its source code may be studied, modified, and reused for non-commercial purposes, subject to the attribution requirements of the license. Commercial exploitation requires prior written permission from Corrosion Labs.

See [LICENSE.md](LICENSE.md) for the full license terms.

## Author

Corrosion Labs

## Support

If you find Concept Indexer useful and want to support its development:

<a href='https://ko-fi.com/Y5Y722A4J4' target='_blank'><img height='36' style='border:0px;height:36px;' src='https://storage.ko-fi.com/cdn/kofi6.png?v=6' border='0' alt='Buy Me a Coffee at ko-fi.com' /></a>
