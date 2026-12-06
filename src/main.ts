import {
	App,
	addIcon,
	ItemView,
	MarkdownView,
	Modal,
	Notice,
	Plugin,
	PluginSettingTab,
	Setting,
	TFile,
	WorkspaceLeaf,
	setIcon
} from "obsidian";

const VIEW_TYPE_CONCEPT_INDEXER = "concept-indexer-view";
const DEFAULT_MASTER_FOLDER_NAME = "Concept Indexer";
const DEFAULT_GLOBAL_INDEX_FILE_NAME = "Concept Index.md";

type LanguageCode = "en" | "es" | "fr" | "de" | "pt-BR" | "pl" | "ja" | "zh-CN";

const TRANSLATIONS = {
	en: {
		title: "Concept Indexer",
		concept: "Concept",
		search: "Search",
		useSelection: "Use selection",
		useShort: "Use",
		scope: "Scope",
		allVault: "Entire vault",
		allVaultDesc: "Include all Markdown files in the vault.",
		processing: "Processing",
		together: "Together",
		togetherDesc: "Treat the selected folders as a single corpus.",
		separate: "Separate",
		separateDesc: "Analyze each selected folder as an independent corpus.",
		options: "Processing options",
		createLinks: "Create wikilinks",
		createMaster: "Create/update master page",
		createIndex: "Create/update global concept index",
		addHashtag: "Add hashtag",
		updateMode: "Master update mode",
		expandMode: "Expand",
		synchronizeMode: "Synchronize",
		process: "Process concept",
		indexMode: "Index",
		enterConcept: "Enter a concept.",
		selectFolder: "Select at least one folder.",
		noSelection: "Select some text in an open note first.",
		ready: "Select a scope and search for a concept.",
		noMatches: "No matches found.",
		notes: "Notes",
		occurrences: "Occurrences",
		entireVaultGroup: "Entire vault",
		openCommand: "Open Concept Indexer",
		openMaster: "Open master page",
		openIndex: "Open global index",
		crossReferences: "Cross references",
		maintenance: "Maintenance",
		analyzeChanges: "Analyze changes",
		changeAnalysis: "Change analysis",
		existing: "Existing",
		deleted: "Deleted",
		identifiers: "Identifiers",
		hashtags: "Hashtags",
		wikilinks: "Wikilinks",
		sharedReferences: "Shared references",
		protectedElements: "Protected elements",
		pluginCreatedElements: "Plugin-created elements",
		noChanges: "No registered changes found.",
		analysisFailed: "Could not analyze changes.",
		previewCleanup: "Preview cleanup",
		executeCleanup: "Execute cleanup",
		confirmCleanup: "Confirm cleanup",
		cleanupCompleted: "Cleanup completed",
		cleanupPartial: "Cleanup completed with conflicts",
		cleanupNoRemovable: "No removable elements found",
		selectMasterForCleanup: "Select a master page",
		cleanupPreview: "Cleanup preview",
		remove: "Remove",
		keepShared: "Keep shared",
		keepProtected: "Keep protected",
		conflict: "Conflict",
		cleanupConflicts: "Conflicts",
		crossReferencesTitle: "Cross references",
		selectCrossReferences: "Select master pages",
		selectAtLeastTwo: "Select at least two concepts.",
		generateCrossReferences: "Generate cross-reference index",
		documentsRelated: "Related documents",
		blocksRelated: "Related blocks",
		crossReferencesCreated: "Cross-reference index updated",
		noMasterPages: "No master pages found.",
		crossReferenceScopeMismatch: "Select master pages from the same scope.",
		searchCrossReferences: "Search matches",
		crossReferenceSearchFailed: "Could not search cross references.",
		noCrossReferenceMatches: "No matches found.",
		searchFirst: "Search for the concept before processing it.",
		nothingEnabled: "Enable at least one processing option.",
		cancel: "Cancel",
		confirm: "Process",
		confirmProcessing: "Confirm processing",
		masterPageName: "Master page name",
		masterPageNameDesc: "Name used to create or update the master page.",
		masterPageNameRequired: "Enter a name for the master page.",
		filesFound: "Files found",
		occurrencesFound: "Occurrences found",
		largeMatchWarning: "There are more than 1,000 matches. Processing may take a while.",
		processingFile: "Processing file",
		processingComplete: "Processing complete",
		filesModified: "Files modified",
		wikilinksCreated: "Wikilinks created",
		hashtagsAdded: "Hashtags added",
		masterPagesCreated: "Master pages created",
		masterPagesUpdated: "Master pages updated",
		globalIndexesCreated: "Global indexes created",
		globalIndexesUpdated: "Global indexes updated",
		processingFailed: "Processing failed. Check the developer console.",
		starting: "Starting...",
		processingFiles: "Processing files...",
		updatingMasters: "Updating master pages...",
		updatingIndex: "Updating global index...",
		searching: "Searching...",
		searchingEntireVault: "Searching entire vault...",
		searchingSelectedScope: "Searching selected scope...",
		searchingConcept: "Searching concept...",
		searchingFolder: "Searching: {folder}",
		processingConcept: "Processing concept...",
		processingButton: "Processing...",
		exampleConcept: "Example: Corrosion Labs",
		collapseExpandScope: "Collapse / expand scope",
		linksShort: "Links",
		masterShort: "Master",
		hashtagShort: "Hashtag",
		multipleMasters: "Multiple separate master pages exist. Open them from the result groups or switch to Together.",
		masterMissing: "Master page does not exist yet.",
		multipleIndexes: "Multiple separate indexes exist. Open the desired Concept Index.md from its folder.",
		indexMissing: "Global concept index does not exist yet.",
		settingsTitle: "Concept Indexer",
		language: "Language",
		languageDesc: "Interface language for the panel and plugin settings.",
		masterFolder: "Master pages folder",
		masterFolderDesc: "Location where all master pages and indexes are stored, regardless of the search scope.",
		indexFilename: "Global index filename",
		indexFilenameDesc: "Filename used for the concept index.",
		ignoredFolders: "Ignored folders",
		ignoredFoldersDesc: "One vault-relative folder per line. Subfolders are ignored automatically.",
		blacklistedConcepts: "Blacklisted concepts",
		blacklistedConceptsDesc: "One excluded concept per line. Matching is case-insensitive.",
		documentation: "Documentation",
		openManual: "Open manual"
	},
	es: {
		title: "Indexador de conceptos",
		concept: "Concepto",
		search: "Buscar",
		useSelection: "Usar selección",
		useShort: "Usar",
		scope: "Ámbito",
		allVault: "Todo el vault",
		allVaultDesc: "Incluye todos los archivos Markdown del vault.",
		processing: "Procesamiento",
		together: "Conjunto",
		togetherDesc: "Trata las carpetas seleccionadas como un único corpus.",
		separate: "Separado",
		separateDesc: "Analiza cada carpeta seleccionada como un corpus independiente.",
		options: "Opciones de procesamiento",
		createLinks: "Crear wikilinks",
		createMaster: "Crear/actualizar página maestra",
		createIndex: "Crear/actualizar índice global de conceptos",
		addHashtag: "Añadir hashtag",
		updateMode: "Modo de actualización de maestras",
		expandMode: "Ampliar",
		synchronizeMode: "Sincronizar",
		process: "Procesar concepto",
		indexMode: "Indexar",
		enterConcept: "Introduce un concepto.",
		selectFolder: "Selecciona al menos una carpeta.",
		noSelection: "Selecciona primero texto en una nota abierta.",
		ready: "Selecciona un ámbito y busca un concepto.",
		noMatches: "No se encontraron coincidencias.",
		notes: "Notas",
		occurrences: "Apariciones",
		entireVaultGroup: "Todo el vault",
		openCommand: "Abrir Indexador de conceptos",
		openMaster: "Abrir página maestra",
		openIndex: "Abrir índice global",
		crossReferences: "Referencias cruzadas",
		maintenance: "Mantenimiento",
		analyzeChanges: "Analizar cambios",
		changeAnalysis: "Análisis de cambios",
		existing: "Existente",
		deleted: "Eliminada",
		identifiers: "Identificadores",
		hashtags: "Hashtags",
		wikilinks: "Wikilinks",
		sharedReferences: "Referencias compartidas",
		protectedElements: "Elementos protegidos",
		pluginCreatedElements: "Elementos creados por el plugin",
		noChanges: "No se encontraron cambios registrados.",
		analysisFailed: "No se pudieron analizar los cambios.",
		previewCleanup: "Previsualizar limpieza",
		executeCleanup: "Ejecutar limpieza",
		confirmCleanup: "Confirmar limpieza",
		cleanupCompleted: "Limpieza completada",
		cleanupPartial: "Limpieza completada con conflictos",
		cleanupNoRemovable: "No se encontraron elementos eliminables",
		selectMasterForCleanup: "Seleccionar página maestra",
		cleanupPreview: "Vista previa de limpieza",
		remove: "Eliminar",
		keepShared: "Conservar compartido",
		keepProtected: "Conservar protegido",
		conflict: "Conflicto",
		cleanupConflicts: "Conflictos",
		crossReferencesTitle: "Referencias cruzadas",
		selectCrossReferences: "Seleccionar páginas maestras",
		selectAtLeastTwo: "Selecciona al menos dos conceptos.",
		generateCrossReferences: "Generar índice de referencias cruzadas",
		documentsRelated: "Documentos relacionados",
		blocksRelated: "Bloques relacionados",
		crossReferencesCreated: "Índice de referencias cruzadas actualizado",
		noMasterPages: "No se encontraron páginas maestras.",
		crossReferenceScopeMismatch: "Selecciona páginas maestras del mismo ámbito.",
		searchCrossReferences: "Buscar coincidencias",
		crossReferenceSearchFailed: "No se pudieron buscar las referencias cruzadas.",
		noCrossReferenceMatches: "No se encontraron coincidencias.",
		searchFirst: "Busca el concepto antes de procesarlo.",
		nothingEnabled: "Activa al menos una opción de procesamiento.",
		cancel: "Cancelar",
		confirm: "Procesar",
		confirmProcessing: "Confirmar procesamiento",
		masterPageName: "Nombre de la página maestra",
		masterPageNameDesc: "Nombre usado para crear o actualizar la página maestra.",
		masterPageNameRequired: "Indica un nombre para la página maestra.",
		filesFound: "Archivos encontrados",
		occurrencesFound: "Apariciones encontradas",
		largeMatchWarning: "Hay más de 1.000 coincidencias. El procesamiento puede tardar.",
		processingFile: "Procesando archivo",
		processingComplete: "Procesamiento completado",
		filesModified: "Archivos modificados",
		wikilinksCreated: "Wikilinks creados",
		hashtagsAdded: "Hashtags añadidos",
		masterPagesCreated: "Páginas maestras creadas",
		masterPagesUpdated: "Páginas maestras actualizadas",
		globalIndexesCreated: "Índices globales creados",
		globalIndexesUpdated: "Índices globales actualizados",
		processingFailed: "El procesamiento ha fallado. Revisa la consola de desarrollador.",
		starting: "Iniciando...",
		processingFiles: "Procesando archivos...",
		updatingMasters: "Actualizando páginas maestras...",
		updatingIndex: "Actualizando índice global...",
		searching: "Buscando...",
		searchingEntireVault: "Buscando en todo el vault...",
		searchingSelectedScope: "Buscando en el ámbito seleccionado...",
		searchingConcept: "Buscando concepto...",
		searchingFolder: "Buscando: {folder}",
		processingConcept: "Procesando concepto...",
		processingButton: "Procesando...",
		exampleConcept: "Ejemplo: Corrosion Labs",
		collapseExpandScope: "Plegar / desplegar ámbito",
		linksShort: "Enlaces",
		masterShort: "Maestra",
		hashtagShort: "Hashtag",
		multipleMasters: "Existen varias páginas maestras separadas. Ábrelas desde los grupos de resultados o cambia a Conjunto.",
		masterMissing: "La página maestra todavía no existe.",
		multipleIndexes: "Existen varios índices separados. Abre el Concept Index.md deseado desde su carpeta.",
		indexMissing: "El índice global todavía no existe.",
		settingsTitle: "Indexador de conceptos",
		language: "Idioma",
		languageDesc: "Idioma de la interfaz del panel y de los ajustes del plugin.",
		masterFolder: "Carpeta de páginas maestras",
		masterFolderDesc: "Ubicación donde se guardan todas las páginas maestras y los índices, independientemente del ámbito de búsqueda.",
		indexFilename: "Nombre del índice global",
		indexFilenameDesc: "Nombre de archivo usado para el índice de conceptos.",
		ignoredFolders: "Carpetas ignoradas",
		ignoredFoldersDesc: "Una carpeta relativa al vault por línea. Sus subcarpetas se ignoran automáticamente.",
		blacklistedConcepts: "Conceptos excluidos",
		blacklistedConceptsDesc: "Un concepto excluido por línea. La comparación no distingue mayúsculas y minúsculas.",
		documentation: "Documentación",
		openManual: "Abrir manual"
	},
	fr: {
		title: "Indexeur de concepts",
		concept: "Concept",
		search: "Rechercher",
		useSelection: "Utiliser la sélection",
		useShort: "Utiliser",
		scope: "Portée",
		allVault: "Tout le vault",
		allVaultDesc: "Inclut tous les fichiers Markdown du vault.",
		processing: "Traitement",
		together: "Ensemble",
		togetherDesc: "Traite les dossiers sélectionnés comme un seul corpus.",
		separate: "Séparé",
		separateDesc: "Analyse chaque dossier sélectionné comme un corpus indépendant.",
		options: "Options de traitement",
		createLinks: "Créer les wikilinks",
		createMaster: "Créer/mettre à jour la page maîtresse",
		createIndex: "Créer/mettre à jour l’index global des concepts",
		addHashtag: "Ajouter un hashtag",
		updateMode: "Mode de mise à jour des pages maîtresses",
		expandMode: "Étendre",
		synchronizeMode: "Synchroniser",
		process: "Traiter le concept",
		indexMode: "Indexer",
		enterConcept: "Saisissez un concept.",
		selectFolder: "Sélectionnez au moins un dossier.",
		noSelection: "Sélectionnez d’abord du texte dans une note ouverte.",
		ready: "Sélectionnez une portée et recherchez un concept.",
		noMatches: "Aucune correspondance trouvée.",
		notes: "Notes",
		occurrences: "Occurrences",
		entireVaultGroup: "Tout le vault",
		openCommand: "Ouvrir Indexeur de concepts",
		openMaster: "Ouvrir la page maîtresse",
		openIndex: "Ouvrir l’index global",
		crossReferences: "Références croisées",
		maintenance: "Maintenance",
		analyzeChanges: "Analyser les changements",
		changeAnalysis: "Analyse des changements",
		existing: "Existante",
		deleted: "Supprimée",
		identifiers: "Identifiants",
		hashtags: "Hashtags",
		wikilinks: "Wikilinks",
		sharedReferences: "Références partagées",
		protectedElements: "Éléments protégés",
		pluginCreatedElements: "Éléments créés par le plugin",
		noChanges: "Aucun changement enregistré.",
		analysisFailed: "Impossible d’analyser les changements.",
		previewCleanup: "Prévisualiser le nettoyage",
		executeCleanup: "Exécuter le nettoyage",
		confirmCleanup: "Confirmer le nettoyage",
		cleanupCompleted: "Nettoyage terminé",
		cleanupPartial: "Nettoyage terminé avec des conflits",
		cleanupNoRemovable: "Aucun élément supprimable trouvé",
		selectMasterForCleanup: "Sélectionner une page maîtresse",
		cleanupPreview: "Aperçu du nettoyage",
		remove: "Supprimer",
		keepShared: "Conserver partagé",
		keepProtected: "Conserver protégé",
		conflict: "Conflit",
		cleanupConflicts: "Conflits",
		crossReferencesTitle: "Références croisées",
		selectCrossReferences: "Sélectionner les pages maîtresses",
		selectAtLeastTwo: "Sélectionnez au moins deux concepts.",
		generateCrossReferences: "Générer l’index des références croisées",
		documentsRelated: "Documents associés",
		blocksRelated: "Blocs associés",
		crossReferencesCreated: "Index des références croisées mis à jour",
		noMasterPages: "Aucune page maîtresse trouvée.",
		crossReferenceScopeMismatch: "Sélectionnez des pages maîtresses de la même portée.",
		searchCrossReferences: "Rechercher les correspondances",
		crossReferenceSearchFailed: "Impossible de rechercher les références croisées.",
		noCrossReferenceMatches: "Aucune correspondance trouvée.",
		searchFirst: "Recherchez le concept avant de le traiter.",
		nothingEnabled: "Activez au moins une option de traitement.",
		cancel: "Annuler",
		confirm: "Traiter",
		confirmProcessing: "Confirmer le traitement",
		masterPageName: "Nom de la page maîtresse",
		masterPageNameDesc: "Nom utilisé pour créer ou mettre à jour la page maîtresse.",
		masterPageNameRequired: "Saisissez un nom pour la page maîtresse.",
		filesFound: "Fichiers trouvés",
		occurrencesFound: "Occurrences trouvées",
		largeMatchWarning: "Plus de 1 000 correspondances ont été trouvées. Le traitement peut prendre un certain temps.",
		processingFile: "Fichier en cours de traitement",
		processingComplete: "Traitement terminé",
		filesModified: "Fichiers modifiés",
		wikilinksCreated: "Wikilinks créés",
		hashtagsAdded: "Hashtags ajoutés",
		masterPagesCreated: "Pages maîtresses créées",
		masterPagesUpdated: "Pages maîtresses mises à jour",
		globalIndexesCreated: "Index globaux créés",
		globalIndexesUpdated: "Index globaux mis à jour",
		processingFailed: "Le traitement a échoué. Consultez la console développeur.",
		starting: "Démarrage...",
		processingFiles: "Traitement des fichiers...",
		updatingMasters: "Mise à jour des pages maîtresses...",
		updatingIndex: "Mise à jour de l’index global...",
		searching: "Recherche...",
		searchingEntireVault: "Recherche dans tout le vault...",
		searchingSelectedScope: "Recherche dans la portée sélectionnée...",
		searchingConcept: "Recherche du concept...",
		searchingFolder: "Recherche : {folder}",
		processingConcept: "Traitement du concept...",
		processingButton: "Traitement...",
		exampleConcept: "Exemple : Corrosion Labs",
		collapseExpandScope: "Réduire / développer la portée",
		linksShort: "Liens",
		masterShort: "Maîtresse",
		hashtagShort: "Hashtag",
		multipleMasters: "Plusieurs pages maîtresses séparées existent. Ouvrez-les depuis les groupes de résultats ou passez en mode Ensemble.",
		masterMissing: "La page maîtresse n’existe pas encore.",
		multipleIndexes: "Plusieurs index séparés existent. Ouvrez le Concept Index.md souhaité depuis son dossier.",
		indexMissing: "L’index global n’existe pas encore.",
		settingsTitle: "Indexeur de concepts",
		language: "Langue",
		languageDesc: "Langue de l’interface du panneau et des réglages du plugin.",
		masterFolder: "Dossier des pages maîtresses",
		masterFolderDesc: "Emplacement où sont stockés tous les index et toutes les pages maîtresses, quelle que soit la portée de recherche.",
		indexFilename: "Nom du fichier d’index global",
		indexFilenameDesc: "Nom de fichier utilisé pour l’index des concepts.",
		ignoredFolders: "Dossiers ignorés",
		ignoredFoldersDesc: "Un dossier relatif au vault par ligne. Les sous-dossiers sont ignorés automatiquement.",
		blacklistedConcepts: "Concepts exclus",
		blacklistedConceptsDesc: "Un concept exclu par ligne. La comparaison ne tient pas compte de la casse.",
		documentation: "Documentation",
		openManual: "Ouvrir le manuel"
	},
	"pt-BR": {
		title: "Indexador de Conceitos",
		concept: "Conceito",
		search: "Buscar",
		useSelection: "Usar seleção",
		useShort: "Usar",
		scope: "Escopo",
		allVault: "Vault inteiro",
		allVaultDesc: "Inclui todos os arquivos Markdown do vault.",
		processing: "Processamento",
		together: "Conjunto",
		togetherDesc: "Trata as pastas selecionadas como um único corpus.",
		separate: "Separado",
		separateDesc: "Analisa cada pasta selecionada como um corpus independente.",
		options: "Opções de processamento",
		createLinks: "Criar wikilinks",
		createMaster: "Criar/atualizar página mestra",
		createIndex: "Criar/atualizar índice global de conceitos",
		addHashtag: "Adicionar hashtag",
		updateMode: "Modo de atualização das páginas mestras",
		expandMode: "Ampliar",
		synchronizeMode: "Sincronizar",
		process: "Processar conceito",
		indexMode: "Indexar",
		enterConcept: "Digite um conceito.",
		selectFolder: "Selecione pelo menos uma pasta.",
		noSelection: "Selecione primeiro um texto em uma nota aberta.",
		ready: "Selecione um escopo e pesquise um conceito.",
		noMatches: "Nenhuma ocorrência encontrada.",
		notes: "Notas",
		occurrences: "Ocorrências",
		entireVaultGroup: "Vault inteiro",
		openCommand: "Abrir Indexador de Conceitos",
		openMaster: "Abrir página mestra",
		openIndex: "Abrir índice global",
		crossReferences: "Referências cruzadas",
		maintenance: "Manutenção",
		analyzeChanges: "Analisar alterações",
		changeAnalysis: "Análise de alterações",
		existing: "Existente",
		deleted: "Eliminada",
		identifiers: "Identificadores",
		hashtags: "Hashtags",
		wikilinks: "Wikilinks",
		sharedReferences: "Referências compartilhadas",
		protectedElements: "Elementos protegidos",
		pluginCreatedElements: "Elementos criados pelo plugin",
		noChanges: "Não foram encontradas alterações registradas.",
		analysisFailed: "Não foi possível analisar as alterações.",
		previewCleanup: "Pré-visualizar limpeza",
		executeCleanup: "Executar limpeza",
		confirmCleanup: "Confirmar limpeza",
		cleanupCompleted: "Limpeza concluída",
		cleanupPartial: "Limpeza concluída com conflitos",
		cleanupNoRemovable: "Nenhum elemento removível encontrado",
		selectMasterForCleanup: "Selecionar página mestra",
		cleanupPreview: "Pré-visualização da limpeza",
		remove: "Remover",
		keepShared: "Manter compartilhado",
		keepProtected: "Manter protegido",
		conflict: "Conflito",
		cleanupConflicts: "Conflitos",
		crossReferencesTitle: "Referências cruzadas",
		selectCrossReferences: "Selecionar páginas mestras",
		selectAtLeastTwo: "Selecione pelo menos dois conceitos.",
		generateCrossReferences: "Gerar índice de referências cruzadas",
		documentsRelated: "Documentos relacionados",
		blocksRelated: "Blocos relacionados",
		crossReferencesCreated: "Índice de referências cruzadas atualizado",
		noMasterPages: "Nenhuma página mestra encontrada.",
		crossReferenceScopeMismatch: "Selecione páginas mestras do mesmo escopo.",
		searchCrossReferences: "Buscar ocorrências",
		crossReferenceSearchFailed: "Não foi possível buscar as referências cruzadas.",
		noCrossReferenceMatches: "Nenhuma ocorrência encontrada.",
		searchFirst: "Pesquise o conceito antes de processá-lo.",
		nothingEnabled: "Ative pelo menos uma opção de processamento.",
		cancel: "Cancelar",
		confirm: "Processar",
		confirmProcessing: "Confirmar processamento",
		masterPageName: "Nome da página mestra",
		masterPageNameDesc: "Nome usado para criar ou atualizar a página mestra.",
		masterPageNameRequired: "Insira um nome para a página mestra.",
		filesFound: "Arquivos encontrados",
		occurrencesFound: "Ocorrências encontradas",
		largeMatchWarning: "Há mais de 1.000 ocorrências. O processamento pode demorar.",
		processingFile: "Processando arquivo",
		processingComplete: "Processamento concluído",
		filesModified: "Arquivos modificados",
		wikilinksCreated: "Wikilinks criados",
		hashtagsAdded: "Hashtags adicionadas",
		masterPagesCreated: "Páginas mestras criadas",
		masterPagesUpdated: "Páginas mestras atualizadas",
		globalIndexesCreated: "Índices globais criados",
		globalIndexesUpdated: "Índices globais atualizados",
		processingFailed: "O processamento falhou. Verifique o console do desenvolvedor.",
		starting: "Iniciando...",
		processingFiles: "Processando arquivos...",
		updatingMasters: "Atualizando páginas mestras...",
		updatingIndex: "Atualizando índice global...",
		searching: "Buscando...",
		searchingEntireVault: "Buscando em todo o vault...",
		searchingSelectedScope: "Buscando no escopo selecionado...",
		searchingConcept: "Buscando conceito...",
		searchingFolder: "Buscando: {folder}",
		processingConcept: "Processando conceito...",
		processingButton: "Processando...",
		exampleConcept: "Exemplo: Corrosion Labs",
		collapseExpandScope: "Recolher / expandir escopo",
		linksShort: "Links",
		masterShort: "Mestra",
		hashtagShort: "Hashtag",
		multipleMasters: "Existem várias páginas mestras separadas. Abra-as pelos grupos de resultados ou altere para Conjunto.",
		masterMissing: "A página mestra ainda não existe.",
		multipleIndexes: "Existem vários índices separados. Abra o Concept Index.md desejado na pasta correspondente.",
		indexMissing: "O índice global de conceitos ainda não existe.",
		settingsTitle: "Indexador de Conceitos",
		language: "Idioma",
		languageDesc: "Idioma da interface do painel e das configurações do plugin.",
		masterFolder: "Pasta das páginas mestras",
		masterFolderDesc: "Local onde todas as páginas mestras e todos os índices são armazenados, independentemente do escopo da pesquisa.",
		indexFilename: "Nome do arquivo do índice global",
		indexFilenameDesc: "Nome do arquivo usado para o índice de conceitos.",
		ignoredFolders: "Pastas ignoradas",
		ignoredFoldersDesc: "Uma pasta relativa ao vault por linha. As subpastas também são ignoradas automaticamente.",
		blacklistedConcepts: "Conceitos excluídos",
		blacklistedConceptsDesc: "Um conceito excluído por linha. A comparação não diferencia maiúsculas e minúsculas.",
		documentation: "Documentação",
		openManual: "Abrir manual"
	},
	de: {
		title: "Konzept-Indexer",
		concept: "Konzept",
		search: "Suchen",
		useSelection: "Auswahl verwenden",
		useShort: "Nutzen",
		scope: "Bereich",
		allVault: "Gesamter Vault",
		allVaultDesc: "Alle Markdown-Dateien im Vault einbeziehen.",
		processing: "Verarbeitung",
		together: "Zusammen",
		togetherDesc: "Die ausgewählten Ordner als einen gemeinsamen Korpus behandeln.",
		separate: "Getrennt",
		separateDesc: "Jeden ausgewählten Ordner als eigenen Korpus analysieren.",
		options: "Verarbeitungsoptionen",
		createLinks: "Wikilinks erstellen",
		createMaster: "Masterseite erstellen/aktualisieren",
		createIndex: "Globalen Konzeptindex erstellen/aktualisieren",
		addHashtag: "Hashtag hinzufügen",
		updateMode: "Aktualisierungsmodus der Masterseiten",
		expandMode: "Erweitern",
		synchronizeMode: "Synchronisieren",
		process: "Konzept verarbeiten",
		indexMode: "Indexieren",
		enterConcept: "Geben Sie ein Konzept ein.",
		selectFolder: "Wählen Sie mindestens einen Ordner aus.",
		noSelection: "Wählen Sie zuerst Text in einer geöffneten Notiz aus.",
		ready: "Wählen Sie einen Bereich und suchen Sie nach einem Konzept.",
		noMatches: "Keine Treffer gefunden.",
		notes: "Notizen",
		occurrences: "Vorkommen",
		entireVaultGroup: "Gesamter Vault",
		openCommand: "Konzept-Indexer öffnen",
		openMaster: "Masterseite öffnen",
		openIndex: "Globalen Index öffnen",
		crossReferences: "Querverweise",
		maintenance: "Wartung",
		analyzeChanges: "Änderungen analysieren",
		changeAnalysis: "Änderungsanalyse",
		existing: "Vorhanden",
		deleted: "Gelöscht",
		identifiers: "Bezeichner",
		hashtags: "Hashtags",
		wikilinks: "Wikilinks",
		sharedReferences: "Gemeinsame Referenzen",
		protectedElements: "Geschützte Elemente",
		pluginCreatedElements: "Vom Plugin erstellte Elemente",
		noChanges: "Keine registrierten Änderungen gefunden.",
		analysisFailed: "Änderungen konnten nicht analysiert werden.",
		previewCleanup: "Bereinigung anzeigen",
		executeCleanup: "Bereinigung ausführen",
		confirmCleanup: "Bereinigung bestätigen",
		cleanupCompleted: "Bereinigung abgeschlossen",
		cleanupPartial: "Bereinigung mit Konflikten abgeschlossen",
		cleanupNoRemovable: "Keine entfernbaren Elemente gefunden",
		selectMasterForCleanup: "Masterseite auswählen",
		cleanupPreview: "Bereinigungsvorschau",
		remove: "Entfernen",
		keepShared: "Gemeinsam behalten",
		keepProtected: "Geschützt behalten",
		conflict: "Konflikt",
		cleanupConflicts: "Konflikte",
		crossReferencesTitle: "Querverweise",
		selectCrossReferences: "Masterseiten auswählen",
		selectAtLeastTwo: "Wählen Sie mindestens zwei Konzepte aus.",
		generateCrossReferences: "Querverweisindex erzeugen",
		documentsRelated: "Verwandte Dokumente",
		blocksRelated: "Verwandte Blöcke",
		crossReferencesCreated: "Querverweisindex aktualisiert",
		noMasterPages: "Keine Masterseiten gefunden.",
		crossReferenceScopeMismatch: "Wählen Sie Masterseiten aus demselben Bereich.",
		searchCrossReferences: "Übereinstimmungen suchen",
		crossReferenceSearchFailed: "Querverweise konnten nicht gesucht werden.",
		noCrossReferenceMatches: "Keine Übereinstimmungen gefunden.",
		searchFirst: "Suchen Sie zuerst nach dem Konzept, bevor Sie es verarbeiten.",
		nothingEnabled: "Aktivieren Sie mindestens eine Verarbeitungsoption.",
		cancel: "Abbrechen",
		confirm: "Verarbeiten",
		confirmProcessing: "Verarbeitung bestätigen",
		masterPageName: "Name der Masterseite",
		masterPageNameDesc: "Name zum Erstellen oder Aktualisieren der Masterseite.",
		masterPageNameRequired: "Geben Sie einen Namen für die Masterseite ein.",
		filesFound: "Gefundene Dateien",
		occurrencesFound: "Gefundene Vorkommen",
		largeMatchWarning: "Es gibt mehr als 1.000 Treffer. Die Verarbeitung kann einige Zeit dauern.",
		processingFile: "Datei wird verarbeitet",
		processingComplete: "Verarbeitung abgeschlossen",
		filesModified: "Geänderte Dateien",
		wikilinksCreated: "Erstellte Wikilinks",
		hashtagsAdded: "Hinzugefügte Hashtags",
		masterPagesCreated: "Erstellte Masterseiten",
		masterPagesUpdated: "Aktualisierte Masterseiten",
		globalIndexesCreated: "Erstellte globale Indizes",
		globalIndexesUpdated: "Aktualisierte globale Indizes",
		processingFailed: "Verarbeitung fehlgeschlagen. Prüfen Sie die Entwicklerkonsole.",
		starting: "Startet...",
		processingFiles: "Dateien werden verarbeitet...",
		updatingMasters: "Masterseiten werden aktualisiert...",
		updatingIndex: "Globaler Index wird aktualisiert...",
		searching: "Suche...",
		searchingEntireVault: "Gesamter Vault wird durchsucht...",
		searchingSelectedScope: "Ausgewählter Bereich wird durchsucht...",
		searchingConcept: "Konzept wird gesucht...",
		searchingFolder: "Suche: {folder}",
		processingConcept: "Konzept wird verarbeitet...",
		processingButton: "Verarbeitung...",
		exampleConcept: "Beispiel: Corrosion Labs",
		collapseExpandScope: "Bereich ein-/ausklappen",
		linksShort: "Links",
		masterShort: "Master",
		hashtagShort: "Hashtag",
		multipleMasters: "Es existieren mehrere getrennte Masterseiten. Öffnen Sie sie über die Ergebnisgruppen oder wechseln Sie zu „Zusammen“.",
		masterMissing: "Die Masterseite existiert noch nicht.",
		multipleIndexes: "Es existieren mehrere getrennte Indizes. Öffnen Sie die gewünschte Concept Index.md im entsprechenden Ordner.",
		indexMissing: "Der globale Konzeptindex existiert noch nicht.",
		settingsTitle: "Konzept-Indexer",
		language: "Sprache",
		languageDesc: "Sprache der Benutzeroberfläche und der Plugin-Einstellungen.",
		masterFolder: "Ordner für Masterseiten",
		masterFolderDesc: "Speicherort für alle Masterseiten und Indizes, unabhängig vom Suchbereich.",
		indexFilename: "Dateiname des globalen Index",
		indexFilenameDesc: "Dateiname für den Konzeptindex.",
		ignoredFolders: "Ignorierte Ordner",
		ignoredFoldersDesc: "Ein Vault-relativer Ordner pro Zeile. Unterordner werden automatisch ebenfalls ignoriert.",
		blacklistedConcepts: "Ausgeschlossene Konzepte",
		blacklistedConceptsDesc: "Ein ausgeschlossenes Konzept pro Zeile. Groß- und Kleinschreibung wird ignoriert.",
		documentation: "Dokumentation",
		openManual: "Handbuch öffnen"
	},
	pl: {
		title: "Indeksator pojęć",
		concept: "Pojęcie",
		search: "Szukaj",
		useSelection: "Użyj zaznaczenia",
		useShort: "Użyj",
		scope: "Zakres",
		allVault: "Cały vault",
		allVaultDesc: "Uwzględnia wszystkie pliki Markdown w vault.",
		processing: "Przetwarzanie",
		together: "Razem",
		togetherDesc: "Traktuje wybrane foldery jako jeden wspólny korpus.",
		separate: "Osobno",
		separateDesc: "Analizuje każdy wybrany folder jako niezależny korpus.",
		options: "Opcje przetwarzania",
		createLinks: "Twórz wikilinki",
		createMaster: "Utwórz/aktualizuj stronę główną",
		createIndex: "Utwórz/aktualizuj globalny indeks pojęć",
		addHashtag: "Dodaj hashtag",
		updateMode: "Tryb aktualizacji stron głównych",
		expandMode: "Rozszerz",
		synchronizeMode: "Synchronizuj",
		process: "Przetwórz pojęcie",
		indexMode: "Indeksuj",
		enterConcept: "Wprowadź pojęcie.",
		selectFolder: "Wybierz co najmniej jeden folder.",
		noSelection: "Najpierw zaznacz tekst w otwartej notatce.",
		ready: "Wybierz zakres i wyszukaj pojęcie.",
		noMatches: "Nie znaleziono dopasowań.",
		notes: "Notatki",
		occurrences: "Wystąpienia",
		entireVaultGroup: "Cały vault",
		openCommand: "Otwórz Indeksator pojęć",
		openMaster: "Otwórz stronę główną",
		openIndex: "Otwórz globalny indeks",
		crossReferences: "Odnośniki krzyżowe",
		maintenance: "Konserwacja",
		analyzeChanges: "Analizuj zmiany",
		changeAnalysis: "Analiza zmian",
		existing: "Istniejąca",
		deleted: "Usunięta",
		identifiers: "Identyfikatory",
		hashtags: "Hashtagi",
		wikilinks: "Wikilinki",
		sharedReferences: "Współdzielone odwołania",
		protectedElements: "Chronione elementy",
		pluginCreatedElements: "Elementy utworzone przez wtyczkę",
		noChanges: "Nie znaleziono zarejestrowanych zmian.",
		analysisFailed: "Nie można przeanalizować zmian.",
		previewCleanup: "Podgląd czyszczenia",
		executeCleanup: "Wykonaj czyszczenie",
		confirmCleanup: "Potwierdź czyszczenie",
		cleanupCompleted: "Czyszczenie zakończone",
		cleanupPartial: "Czyszczenie zakończone z konfliktami",
		cleanupNoRemovable: "Nie znaleziono elementów do usunięcia",
		selectMasterForCleanup: "Wybierz stronę główną",
		cleanupPreview: "Podgląd czyszczenia",
		remove: "Usuń",
		keepShared: "Zachowaj współdzielone",
		keepProtected: "Zachowaj chronione",
		conflict: "Konflikt",
		cleanupConflicts: "Konflikty",
		crossReferencesTitle: "Odnośniki krzyżowe",
		selectCrossReferences: "Wybierz strony główne",
		selectAtLeastTwo: "Wybierz co najmniej dwa pojęcia.",
		generateCrossReferences: "Utwórz indeks odnośników krzyżowych",
		documentsRelated: "Powiązane dokumenty",
		blocksRelated: "Powiązane bloki",
		crossReferencesCreated: "Indeks odnośników krzyżowych zaktualizowany",
		noMasterPages: "Nie znaleziono stron głównych.",
		crossReferenceScopeMismatch: "Wybierz strony główne z tego samego zakresu.",
		searchCrossReferences: "Wyszukaj dopasowania",
		crossReferenceSearchFailed: "Nie można wyszukać odnośników krzyżowych.",
		noCrossReferenceMatches: "Nie znaleziono dopasowań.",
		searchFirst: "Najpierw wyszukaj pojęcie, zanim je przetworzysz.",
		nothingEnabled: "Włącz co najmniej jedną opcję przetwarzania.",
		cancel: "Anuluj",
		confirm: "Przetwórz",
		confirmProcessing: "Potwierdź przetwarzanie",
		masterPageName: "Nazwa strony głównej",
		masterPageNameDesc: "Nazwa używana do utworzenia lub aktualizacji strony głównej.",
		masterPageNameRequired: "Wprowadź nazwę strony głównej.",
		filesFound: "Znalezione pliki",
		occurrencesFound: "Znalezione wystąpienia",
		largeMatchWarning: "Znaleziono ponad 1 000 dopasowań. Przetwarzanie może potrwać dłużej.",
		processingFile: "Przetwarzany plik",
		processingComplete: "Przetwarzanie zakończone",
		filesModified: "Zmodyfikowane pliki",
		wikilinksCreated: "Utworzone wikilinki",
		hashtagsAdded: "Dodane hashtagi",
		masterPagesCreated: "Utworzone strony główne",
		masterPagesUpdated: "Zaktualizowane strony główne",
		globalIndexesCreated: "Utworzone globalne indeksy",
		globalIndexesUpdated: "Zaktualizowane globalne indeksy",
		processingFailed: "Przetwarzanie nie powiodło się. Sprawdź konsolę deweloperską.",
		starting: "Uruchamianie...",
		processingFiles: "Przetwarzanie plików...",
		updatingMasters: "Aktualizowanie stron głównych...",
		updatingIndex: "Aktualizowanie globalnego indeksu...",
		searching: "Wyszukiwanie...",
		searchingEntireVault: "Przeszukiwanie całego vault...",
		searchingSelectedScope: "Przeszukiwanie wybranego zakresu...",
		searchingConcept: "Wyszukiwanie pojęcia...",
		searchingFolder: "Wyszukiwanie: {folder}",
		processingConcept: "Przetwarzanie pojęcia...",
		processingButton: "Przetwarzanie...",
		exampleConcept: "Przykład: Corrosion Labs",
		collapseExpandScope: "Zwiń / rozwiń zakres",
		linksShort: "Linki",
		masterShort: "Główna",
		hashtagShort: "Hashtag",
		multipleMasters: "Istnieje kilka oddzielnych stron głównych. Otwórz je z grup wyników albo przełącz tryb na Razem.",
		masterMissing: "Strona główna jeszcze nie istnieje.",
		multipleIndexes: "Istnieje kilka oddzielnych indeksów. Otwórz odpowiedni plik Concept Index.md z właściwego folderu.",
		indexMissing: "Globalny indeks pojęć jeszcze nie istnieje.",
		settingsTitle: "Indeksator pojęć",
		language: "Język",
		languageDesc: "Język interfejsu panelu i ustawień wtyczki.",
		masterFolder: "Folder stron głównych",
		masterFolderDesc: "Lokalizacja, w której przechowywane są wszystkie strony główne i indeksy, niezależnie od zakresu wyszukiwania.",
		indexFilename: "Nazwa pliku globalnego indeksu",
		indexFilenameDesc: "Nazwa pliku używanego jako indeks pojęć.",
		ignoredFolders: "Ignorowane foldery",
		ignoredFoldersDesc: "Jeden folder względny względem vault na linię. Podfoldery są ignorowane automatycznie.",
		blacklistedConcepts: "Wykluczone pojęcia",
		blacklistedConceptsDesc: "Jedno wykluczone pojęcie w wierszu. Wielkość liter nie ma znaczenia.",
		documentation: "Dokumentacja",
		openManual: "Otwórz instrukcję"
	},
	ja: {
		title: "コンセプトインデクサー",
		concept: "コンセプト",
		search: "検索",
		useSelection: "選択範囲を使用",
		useShort: "使用",
		scope: "対象範囲",
		allVault: "Vault 全体",
		allVaultDesc: "Vault 内のすべての Markdown ファイルを対象にします。",
		processing: "処理",
		together: "まとめて処理",
		togetherDesc: "選択したフォルダーを1つのコーパスとして扱います。",
		separate: "個別に処理",
		separateDesc: "選択した各フォルダーを独立したコーパスとして解析します。",
		options: "処理オプション",
		createLinks: "Wikilink を作成",
		createMaster: "マスターページを作成 / 更新",
		createIndex: "グローバルコンセプトインデックスを作成 / 更新",
		addHashtag: "ハッシュタグを追加",
		updateMode: "マスターページの更新モード",
		expandMode: "拡張",
		synchronizeMode: "同期",
		process: "コンセプトを処理",
		indexMode: "索引",
		enterConcept: "コンセプトを入力してください。",
		selectFolder: "少なくとも1つのフォルダーを選択してください。",
		noSelection: "先に開いているノート内のテキストを選択してください。",
		ready: "対象範囲を選択してコンセプトを検索してください。",
		noMatches: "一致する項目が見つかりませんでした。",
		notes: "ノート",
		occurrences: "出現数",
		entireVaultGroup: "Vault 全体",
		openCommand: "コンセプトインデクサーを開く",
		openMaster: "マスターページを開く",
		openIndex: "グローバルインデックスを開く",
		crossReferences: "相互参照",
		maintenance: "メンテナンス",
		analyzeChanges: "変更を分析",
		changeAnalysis: "変更分析",
		existing: "存在",
		deleted: "削除済み",
		identifiers: "識別子",
		hashtags: "ハッシュタグ",
		wikilinks: "Wikilink",
		sharedReferences: "共有参照",
		protectedElements: "保護された要素",
		pluginCreatedElements: "プラグイン作成要素",
		noChanges: "登録された変更はありません。",
		analysisFailed: "変更を分析できませんでした。",
		previewCleanup: "クリーンアップをプレビュー",
		executeCleanup: "クリーンアップを実行",
		confirmCleanup: "クリーンアップを確認",
		cleanupCompleted: "クリーンアップ完了",
		cleanupPartial: "競合ありでクリーンアップ完了",
		cleanupNoRemovable: "削除可能な要素がありません",
		selectMasterForCleanup: "マスターページを選択",
		cleanupPreview: "クリーンアップのプレビュー",
		remove: "削除",
		keepShared: "共有を保持",
		keepProtected: "保護を保持",
		conflict: "競合",
		cleanupConflicts: "競合",
		crossReferencesTitle: "相互参照",
		selectCrossReferences: "マスターページを選択",
		selectAtLeastTwo: "2つ以上のコンセプトを選択してください。",
		generateCrossReferences: "相互参照インデックスを生成",
		documentsRelated: "関連ドキュメント",
		blocksRelated: "関連ブロック",
		crossReferencesCreated: "相互参照インデックスを更新しました",
		noMasterPages: "マスターページが見つかりません。",
		crossReferenceScopeMismatch: "同じ対象範囲のマスターページを選択してください。",
		searchCrossReferences: "一致を検索",
		crossReferenceSearchFailed: "相互参照を検索できませんでした。",
		noCrossReferenceMatches: "一致が見つかりません。",
		searchFirst: "処理する前にコンセプトを検索してください。",
		nothingEnabled: "少なくとも1つの処理オプションを有効にしてください。",
		cancel: "キャンセル",
		confirm: "処理",
		confirmProcessing: "処理を確認",
		masterPageName: "マスターページ名",
		masterPageNameDesc: "マスターページの作成または更新に使用する名前です。",
		masterPageNameRequired: "マスターページ名を入力してください。",
		filesFound: "見つかったファイル",
		occurrencesFound: "見つかった出現箇所",
		largeMatchWarning: "1,000件を超える一致が見つかりました。処理に時間がかかる場合があります。",
		processingFile: "処理中のファイル",
		processingComplete: "処理が完了しました",
		filesModified: "変更されたファイル",
		wikilinksCreated: "作成された Wikilink",
		hashtagsAdded: "追加されたハッシュタグ",
		masterPagesCreated: "作成されたマスターページ",
		masterPagesUpdated: "更新されたマスターページ",
		globalIndexesCreated: "作成されたグローバルインデックス",
		globalIndexesUpdated: "更新されたグローバルインデックス",
		processingFailed: "処理に失敗しました。開発者コンソールを確認してください。",
		starting: "開始しています...",
		processingFiles: "ファイルを処理しています...",
		updatingMasters: "マスターページを更新しています...",
		updatingIndex: "グローバルインデックスを更新しています...",
		searching: "検索中...",
		searchingEntireVault: "Vault 全体を検索しています...",
		searchingSelectedScope: "選択した対象範囲を検索しています...",
		searchingConcept: "コンセプトを検索しています...",
		searchingFolder: "検索中: {folder}",
		processingConcept: "コンセプトを処理しています...",
		processingButton: "処理中...",
		exampleConcept: "例: Corrosion Labs",
		collapseExpandScope: "対象範囲を折りたたむ / 展開する",
		linksShort: "リンク",
		masterShort: "マスター",
		hashtagShort: "ハッシュタグ",
		multipleMasters: "複数の個別マスターページがあります。結果グループから開くか、「まとめて処理」に切り替えてください。",
		masterMissing: "マスターページはまだ存在しません。",
		multipleIndexes: "複数の個別インデックスがあります。該当フォルダーから目的の Concept Index.md を開いてください。",
		indexMissing: "グローバルコンセプトインデックスはまだ存在しません。",
		settingsTitle: "コンセプトインデクサー",
		language: "言語",
		languageDesc: "パネルとプラグイン設定の表示言語です。",
		masterFolder: "マスターページ用フォルダー",
		masterFolderDesc: "検索範囲に関係なく、すべてのマスターページとインデックスを保存する場所です。",
		indexFilename: "グローバルインデックスのファイル名",
		indexFilenameDesc: "コンセプトインデックスに使用するファイル名です。",
		ignoredFolders: "無視するフォルダー",
		ignoredFoldersDesc: "Vault 相対パスのフォルダーを1行に1つ入力します。サブフォルダーも自動的に無視されます。",
		blacklistedConcepts: "除外するコンセプト",
		blacklistedConceptsDesc: "除外するコンセプトを1行に1つ入力します。大文字と小文字は区別しません。",
		documentation: "ドキュメント",
		openManual: "マニュアルを開く"
	},
	"zh-CN": {
		title: "概念索引器",
		concept: "概念",
		search: "搜索",
		useSelection: "使用所选内容",
		useShort: "使用",
		scope: "范围",
		allVault: "整个 Vault",
		allVaultDesc: "包含 Vault 中的所有 Markdown 文件。",
		processing: "处理",
		together: "合并处理",
		togetherDesc: "将所选文件夹作为一个整体语料库处理。",
		separate: "分别处理",
		separateDesc: "将每个所选文件夹作为独立语料库进行分析。",
		options: "处理选项",
		createLinks: "创建 Wikilink",
		createMaster: "创建/更新主页面",
		createIndex: "创建/更新全局概念索引",
		addHashtag: "添加标签",
		updateMode: "主页面更新模式",
		expandMode: "扩展",
		synchronizeMode: "同步",
		process: "处理概念",
		indexMode: "索引",
		enterConcept: "请输入概念。",
		selectFolder: "请至少选择一个文件夹。",
		noSelection: "请先在打开的笔记中选择文本。",
		ready: "请选择范围并搜索一个概念。",
		noMatches: "未找到匹配项。",
		notes: "笔记",
		occurrences: "出现次数",
		entireVaultGroup: "整个 Vault",
		openCommand: "打开概念索引器",
		openMaster: "打开主页面",
		openIndex: "打开全局索引",
		crossReferences: "交叉引用",
		maintenance: "维护",
		analyzeChanges: "分析更改",
		changeAnalysis: "更改分析",
		existing: "存在",
		deleted: "已删除",
		identifiers: "标识符",
		hashtags: "标签",
		wikilinks: "Wikilink",
		sharedReferences: "共享引用",
		protectedElements: "受保护元素",
		pluginCreatedElements: "插件创建的元素",
		noChanges: "未找到已登记的更改。",
		analysisFailed: "无法分析更改。",
		previewCleanup: "预览清理",
		executeCleanup: "执行清理",
		confirmCleanup: "确认清理",
		cleanupCompleted: "清理完成",
		cleanupPartial: "清理完成，但存在冲突",
		cleanupNoRemovable: "未找到可删除的元素",
		selectMasterForCleanup: "选择主页面",
		cleanupPreview: "清理预览",
		remove: "删除",
		keepShared: "保留共享项",
		keepProtected: "保留受保护项",
		conflict: "冲突",
		cleanupConflicts: "冲突",
		crossReferencesTitle: "交叉引用",
		selectCrossReferences: "选择主页面",
		selectAtLeastTwo: "请至少选择两个概念。",
		generateCrossReferences: "生成交叉引用索引",
		documentsRelated: "相关文档",
		blocksRelated: "相关块",
		crossReferencesCreated: "交叉引用索引已更新",
		noMasterPages: "未找到主页面。",
		crossReferenceScopeMismatch: "请选择同一范围内的主页面。",
		searchCrossReferences: "搜索匹配项",
		crossReferenceSearchFailed: "无法搜索交叉引用。",
		noCrossReferenceMatches: "未找到匹配项。",
		searchFirst: "请先搜索概念，然后再进行处理。",
		nothingEnabled: "请至少启用一个处理选项。",
		cancel: "取消",
		confirm: "处理",
		confirmProcessing: "确认处理",
		masterPageName: "主页面名称",
		masterPageNameDesc: "用于创建或更新主页面的名称。",
		masterPageNameRequired: "请输入主页面名称。",
		filesFound: "找到的文件",
		occurrencesFound: "找到的出现次数",
		largeMatchWarning: "匹配数量超过 1,000 个，处理可能需要一些时间。",
		processingFile: "正在处理的文件",
		processingComplete: "处理完成",
		filesModified: "已修改文件",
		wikilinksCreated: "已创建的 Wikilink",
		hashtagsAdded: "已添加的标签",
		masterPagesCreated: "已创建的主页面",
		masterPagesUpdated: "已更新的主页面",
		globalIndexesCreated: "已创建的全局索引",
		globalIndexesUpdated: "已更新的全局索引",
		processingFailed: "处理失败。请检查开发者控制台。",
		starting: "正在启动...",
		processingFiles: "正在处理文件...",
		updatingMasters: "正在更新主页面...",
		updatingIndex: "正在更新全局索引...",
		searching: "正在搜索...",
		searchingEntireVault: "正在搜索整个 Vault...",
		searchingSelectedScope: "正在搜索所选范围...",
		searchingConcept: "正在搜索概念...",
		searchingFolder: "正在搜索：{folder}",
		processingConcept: "正在处理概念...",
		processingButton: "处理中...",
		exampleConcept: "示例：Corrosion Labs",
		collapseExpandScope: "折叠 / 展开范围",
		linksShort: "链接",
		masterShort: "主页面",
		hashtagShort: "标签",
		multipleMasters: "存在多个独立主页面。请从结果组中打开，或切换到“合并处理”。",
		masterMissing: "主页面尚不存在。",
		multipleIndexes: "存在多个独立索引。请从对应文件夹中打开所需的 Concept Index.md。",
		indexMissing: "全局概念索引尚不存在。",
		settingsTitle: "概念索引器",
		language: "语言",
		languageDesc: "面板和插件设置的界面语言。",
		masterFolder: "主页面文件夹",
		masterFolderDesc: "用于保存所有主页面和索引的位置，与搜索范围无关。",
		indexFilename: "全局索引文件名",
		indexFilenameDesc: "用于概念索引的文件名。",
		ignoredFolders: "忽略的文件夹",
		ignoredFoldersDesc: "每行输入一个相对于 Vault 的文件夹路径。其子文件夹也会自动忽略。",
		blacklistedConcepts: "排除的概念",
		blacklistedConceptsDesc: "每行输入一个排除的概念。匹配不区分大小写。",
		documentation: "文档",
		openManual: "打开手册"
	},
} as const;

type TranslationKey = keyof typeof TRANSLATIONS.en;


type SearchResult = {
	file: TFile;
	occurrences: number;
};

type ReferenceTarget = {
	label: string;
	link: string;
	excerpt?: string;
};

type MasterPageCandidate = {
	file: TFile;
	concept: string;
	scope: string;
};

type CrossReferenceMasterData = {
	documents: Map<string, {
		label: string;
		blocks: Map<string, string>;
	}>;
};

type CrossReferencePlan = {
	files: TFile[];
	scope: string;
	crossName: string;
	crossPath: string;
	content: string;
	documentCount: number;
	blockCount: number;
	documents: Array<{ path: string; label: string }>;
	blocks: Array<{ path: string; label: string }>;
};

type ProcessingMode = "together" | "separate";

type MasterUpdateMode = "expand" | "synchronize";

type SearchGroup = {
	name: string;
	folders: string[] | null;
	results: SearchResult[];
};

type FolderNode = {
	path: string;
	name: string;
	children: FolderNode[];
};

type ProcessOptions = {
	createLinks: boolean;
	createMaster: boolean;
	addHashtag: boolean;
	masterUpdateMode: MasterUpdateMode;
};

type ProcessSummary = {
	filesModified: number;
	wikilinksCreated: number;
	hashtagsAdded: number;
	masterPagesCreated: number;
	masterPagesUpdated: number;
	globalIndexesCreated: number;
	globalIndexesUpdated: number;
};

type ChangeType = "wikilink" | "hashtag" | "identifier";

type ChangeLogEntry = {
	type: ChangeType;
	document: string;
	content: string;
	masterPages: string[];
	created: boolean;
};

type ChangeLog = {
	version: 1;
	entries: ChangeLogEntry[];
};

type ChangeAnalysisMaster = {
	path: string;
	exists: boolean;
	identifiers: number;
	hashtags: number;
	wikilinks: number;
	sharedReferences: number;
	protectedElements: number;
	pluginCreatedElements: number;
};

type ChangeAnalysis = {
	masters: ChangeAnalysisMaster[];
	sharedEntries: ChangeLogEntry[];
};

type CleanupCategory =
	| "remove"
	| "keepShared"
	| "keepProtected"
	| "conflict";

type CleanupPreviewItem = ChangeLogEntry & {
	category: CleanupCategory;
};

type CleanupPreview = {
	masterPage: string;
	items: CleanupPreviewItem[];
	};

type ProgressUpdate = {
	phase: string;
	current: number;
	total: number;
	filePath?: string;
};

type PersistedUiState = {
	concept: string;
	scopeAll: boolean;
	selectedFolders: string[];
	processingMode: ProcessingMode;
	createLinks: boolean;
	createMaster: boolean;
	addHashtag: boolean;
	masterUpdateMode: MasterUpdateMode;
	scopeCollapsed: boolean;
};

type PluginSettings = {
	language: LanguageCode;
	masterFolder: string;
	globalIndexFileName: string;
	ignoredFolders: string[];
	blacklistedConcepts: string[];
};

type PluginData = {
	ui: PersistedUiState;
	settings: PluginSettings;
};

const DEFAULT_DATA: PluginData = {
	ui: {
		concept: "",
		scopeAll: true,
		selectedFolders: [],
		processingMode: "together",
		createLinks: true,
		createMaster: true,
		addHashtag: false,
		masterUpdateMode: "expand",
		scopeCollapsed: false
	},
	settings: {
		language: "en",
		masterFolder: DEFAULT_MASTER_FOLDER_NAME,
		globalIndexFileName: DEFAULT_GLOBAL_INDEX_FILE_NAME,
		ignoredFolders: [],
		blacklistedConcepts: []
	}
};

class ConfirmProcessModal extends Modal {
	private plugin: ConceptIndexerPlugin;
	private concept: string;
	private groups: SearchGroup[];
	private options: ProcessOptions;
	private onConfirm: (masterPageName: string) => void;
	private masterPageName: string;

	constructor(
		plugin: ConceptIndexerPlugin,
		concept: string,
		groups: SearchGroup[],
		options: ProcessOptions,
		onConfirm: (masterPageName: string) => void
	) {
		super(plugin.app);
		this.plugin = plugin;
		this.concept = concept;
		this.groups = groups;
		this.options = options;
		this.onConfirm = onConfirm;
		this.masterPageName = this.getSuggestedMasterName();
	}

	private getSuggestedMasterName(): string {
		const relativeFolders = Array.from(
			new Set(
				this.groups.flatMap((group) =>
					(group.folders ?? []).map((folder) =>
						this.toVaultRelativePath(folder)
					)
				)
			)
		).filter((folder) => folder.length > 0);

		const folderPart = relativeFolders.length > 0
			? relativeFolders.join(" + ")
			: "General";

		return this.toValidFileName(
			`${this.concept} - ${folderPart}`
		);
	}

	private toVaultRelativePath(path: string): string {
		const normalizedPath = path.replace(/\\/g, "/");
		const adapter = this.plugin.app.vault.adapter as typeof this.plugin.app.vault.adapter & {
			getBasePath?: () => string;
		};
		const vaultRoot = (adapter.getBasePath?.() ?? "")
			.replace(/\\/g, "/")
			.replace(/\/+$/, "");
		const rootPrefix = `${vaultRoot}/`;

		if (
			normalizedPath.toLowerCase().startsWith(
				rootPrefix.toLowerCase()
			)
		) {
			return normalizedPath.slice(rootPrefix.length);
		}

		return normalizedPath
			.replace(/^\/+/, "")
			.replace(/^[A-Za-z]:\//, "");
	}

	private toValidFileName(value: string): string {
		return value
			.replace(/[\\/:*?"<>|]/g, "-")
			.replace(/\s+/g, " ")
			.trim();
	}

	onOpen() {
		const { contentEl } = this;

		const totalFiles = new Set(
			this.groups.flatMap((group) =>
				group.results.map((result) => result.file.path)
			)
		).size;

		const totalOccurrences = this.groups.reduce(
			(sum, group) =>
				sum +
				group.results.reduce(
					(groupSum, result) =>
						groupSum + result.occurrences,
					0
				),
			0
		);

		contentEl.createEl("h2", {
			text: this.plugin.t("confirmProcessing")
		});

		contentEl.createEl("p", {
			text: `${this.plugin.t("concept")}: ${this.concept}`
		});

		contentEl.createEl("p", {
			text:
				`${this.plugin.t("filesFound")}: ${totalFiles} · ` +
				`${this.plugin.t("occurrencesFound")}: ${totalOccurrences}`
		});

		if (totalOccurrences > 1000) {
			contentEl.createEl("p", {
				text: this.plugin.t("largeMatchWarning")
			});
		}

		const optionsList = contentEl.createEl("ul");

		if (this.options.createLinks) {
			optionsList.createEl("li", {
				text: this.plugin.t("createLinks")
			});
		}

		if (this.options.createMaster) {
			const masterPageNameSetting = new Setting(contentEl);
			masterPageNameSetting.settingEl.addClass(
				"concept-indexer-master-page-setting"
			);
			masterPageNameSetting
				.setName(this.plugin.t("masterPageName"))
				.setDesc(this.plugin.t("masterPageNameDesc"))
				.addText((text) => {
					text
						.setValue(this.masterPageName)
						.onChange((value) => {
							this.masterPageName = value;
						});
					text.inputEl.addClass("concept-indexer-master-page-name");
					text.inputEl.select();
				});

			optionsList.createEl("li", {
				text: this.plugin.t("createMaster")
			});

			optionsList.createEl("li", {
				text: this.plugin.t(
					this.options.masterUpdateMode ===
						"expand"
						? "expandMode"
						: "synchronizeMode"
				)
			});

			optionsList.createEl("li", {
				text: this.plugin.t("createIndex")
			});
		}

		if (this.options.addHashtag) {
			optionsList.createEl("li", {
				text: this.plugin.t("addHashtag")
			});
		}

		new Setting(contentEl)
			.addButton((button) => {
				button
					.setButtonText(this.plugin.t("cancel"))
					.onClick(() => this.close());
			})
			.addButton((button) => {
				button
					.setButtonText(this.plugin.t("confirm"))
					.setCta()
					.onClick(() => {
						const masterPageName =
							this.masterPageName.trim();

						if (
							this.options.createMaster &&
							!masterPageName
						) {
							new Notice(
								this.plugin.t("masterPageNameRequired")
							);
							return;
						}

						this.close();
						this.onConfirm(masterPageName);
					});
			});
	}

	onClose() {
		this.contentEl.empty();
	}
}

class ConceptIndexerView extends ItemView {
	private plugin: ConceptIndexerPlugin;

	private concept = "";
	private masterPageName = "";
	private scopeAll = true;
	private selectedFolders = new Set<string>();
	private processingMode: ProcessingMode = "together";
	private groups: SearchGroup[] = [];
	private expandedFolders = new Set<string>();

	private createLinks = true;
	private createMaster = true;
	private addHashtag = false;
	private masterUpdateMode: MasterUpdateMode = "expand";

	private isProcessing = false;
	private progressPhase = "";
	private progressCurrent = 0;
	private progressTotal = 0;
	private progressFilePath = "";

	private isSearching = false;
	private searchPhase = "";
	private searchCurrent = 0;
	private searchTotal = 0;
	private searchProgressLabel: HTMLElement | null = null;
	private searchProgressBar: HTMLProgressElement | null = null;
	private processingProgressLabel: HTMLElement | null = null;
	private processingProgressBar: HTMLProgressElement | null = null;
	private processingProgressFile: HTMLElement | null = null;

	private crossReferenceMode = false;
	private crossSelectedPaths = new Set<string>();
	private crossSelectedScope = "";
	private crossReferencePlan: CrossReferencePlan | null = null;
	private crossReferenceSearching = false;
	private crossReferenceError = "";

	private scopeCollapsed = false;

	constructor(
		leaf: WorkspaceLeaf,
		plugin: ConceptIndexerPlugin
	) {
		super(leaf);
		this.plugin = plugin;

		const state = plugin.getUiState();

		this.concept = state.concept;
		this.scopeAll = state.scopeAll;
		this.selectedFolders = new Set(
			state.selectedFolders
		);
		this.processingMode = state.processingMode;
		this.createLinks = state.createLinks;
		this.createMaster = state.createMaster;
		this.addHashtag = state.addHashtag;
		this.masterUpdateMode =
			state.masterUpdateMode ?? "expand";
		this.scopeCollapsed = state.scopeCollapsed;
	}

	getViewType(): string {
		return VIEW_TYPE_CONCEPT_INDEXER;
	}

	getDisplayText(): string {
		return this.plugin.t("title");
	}

	getIcon(): string {
		return "concept-indexer-icon";
	}

	async onOpen() {
		this.initializeExpandedFolders();
		this.render();
	}

	private persistUiState() {
		void this.plugin.updateUiState({
			concept: this.concept,
			scopeAll: this.scopeAll,
			selectedFolders:
				Array.from(this.selectedFolders),
			processingMode: this.processingMode,
			createLinks: this.createLinks,
			createMaster: this.createMaster,
			addHashtag: this.addHashtag,
			masterUpdateMode: this.masterUpdateMode,
			scopeCollapsed: this.scopeCollapsed
		});
	}

	requestRender() {
		this.render();
	}

	private initializeExpandedFolders() {
		const tree = this.buildFolderTree();

		for (const node of tree) {
			if (node.children.length > 0) {
				this.expandedFolders.add(node.path);
			}
		}
	}

	private buildFolderTree(): FolderNode[] {
		const folderPaths = new Set<string>();

		for (const file of this.app.vault.getMarkdownFiles()) {
			if (
				this.plugin.isMasterPage(file.path) ||
				this.plugin.isIgnoredPath(file.path)
			) {
				continue;
			}

			const parts = file.path.split("/");

			if (parts.length <= 1) {
				continue;
			}

			parts.pop();

			let currentPath = "";

			for (const part of parts) {
				currentPath = currentPath
					? `${currentPath}/${part}`
					: part;

				if (
					this.plugin.isMasterFolderPath(currentPath) ||
					this.plugin.isIgnoredPath(currentPath)
				) {
					break;
				}

				folderPaths.add(currentPath);
			}
		}

		const nodeMap = new Map<string, FolderNode>();

		for (const path of folderPaths) {
			const parts = path.split("/");
			const name = parts[parts.length - 1];

			nodeMap.set(path, {
				path,
				name,
				children: []
			});
		}

		const roots: FolderNode[] = [];

		for (const node of nodeMap.values()) {
			const slashIndex = node.path.lastIndexOf("/");

			if (slashIndex === -1) {
				roots.push(node);
				continue;
			}

			const parentPath = node.path.substring(0, slashIndex);
			const parent = nodeMap.get(parentPath);

			if (parent) {
				parent.children.push(node);
			}
		}

		const sortNodes = (nodes: FolderNode[]) => {
			nodes.sort((a, b) => a.name.localeCompare(b.name));

			for (const node of nodes) {
				sortNodes(node.children);
			}
		};

		sortNodes(roots);

		return roots;
	}

	private getSelectedFolderList(): string[] {
		return Array.from(this.selectedFolders).sort((a, b) =>
			a.localeCompare(b)
		);
	}

	private toggleFolderSelection(
		folderPath: string,
		selected: boolean
	) {
		if (selected) {
			for (const existing of Array.from(this.selectedFolders)) {
				if (existing.startsWith(`${folderPath}/`)) {
					this.selectedFolders.delete(existing);
				}
			}

			const hasSelectedAncestor = Array.from(
				this.selectedFolders
			).some((existing) =>
				folderPath.startsWith(`${existing}/`)
			);

			if (!hasSelectedAncestor) {
				this.selectedFolders.add(folderPath);
			}
		} else {
			this.selectedFolders.delete(folderPath);
		}

		this.groups = [];
		this.persistUiState();
		this.render();
	}

	private renderFolderTree(
		container: HTMLElement,
		nodes: FolderNode[],
		depth = 0
	) {
		for (const node of nodes) {
			const row = container.createDiv({
				cls: "concept-indexer-folder-row"
			});

			row.style.display = "flex";
			row.style.alignItems = "center";
			row.style.gap = "6px";
			row.style.paddingLeft = `${depth * 18}px`;
			row.style.minHeight = "30px";

			const hasChildren = node.children.length > 0;

			const expander = row.createSpan({
				text: hasChildren
					? this.expandedFolders.has(node.path)
						? "▾"
						: "▸"
					: ""
			});

			expander.style.display = "inline-block";
			expander.style.width = "16px";
			expander.style.cursor = hasChildren
				? "pointer"
				: "default";
			expander.style.userSelect = "none";

			if (hasChildren) {
				expander.addEventListener("click", () => {
					if (this.expandedFolders.has(node.path)) {
						this.expandedFolders.delete(node.path);
					} else {
						this.expandedFolders.add(node.path);
					}

					this.render();
				});
			}

			const checkbox = row.createEl("input", {
				type: "checkbox"
			});

			const selectedByAncestor = Array.from(
				this.selectedFolders
			).some((folder) =>
				node.path.startsWith(`${folder}/`)
			);

			checkbox.checked =
				this.scopeAll ||
				this.selectedFolders.has(node.path) ||
				selectedByAncestor;

			checkbox.disabled =
				this.scopeAll || selectedByAncestor;

			checkbox.addEventListener("change", () => {
				this.toggleFolderSelection(
					node.path,
					checkbox.checked
				);
			});

			const label = row.createSpan({
				text: node.name
			});

			label.style.cursor = "pointer";
			label.style.flex = "1";

			label.addEventListener("click", () => {
				if (
					this.scopeAll ||
					selectedByAncestor
				) {
					return;
				}

				this.toggleFolderSelection(
					node.path,
					!this.selectedFolders.has(node.path)
				);
			});

			if (
				hasChildren &&
				this.expandedFolders.has(node.path)
			) {
				this.renderFolderTree(
					container,
					node.children,
					depth + 1
				);
			}
		}
	}

	private getEditorSelection(): string {
		return this.plugin.getEditorSelection();
	}

	private async runSearchFromView(concept: string) {
		if (!concept) {
			new Notice(this.plugin.t("enterConcept"));
			return;
		}

		if (
			!this.scopeAll &&
			this.selectedFolders.size === 0
		) {
			new Notice(this.plugin.t("selectFolder"));
			return;
		}

		this.concept = concept;
		this.persistUiState();
		this.isSearching = true;
		this.searchPhase = this.plugin.t("searching");
		this.searchCurrent = 0;
		this.searchTotal = 0;
		this.groups = [];
		this.render();

		try {
			if (this.scopeAll) {
				const results =
					await this.plugin.searchConcept(
						concept,
						null,
						(progress) => {
							this.searchPhase = this.plugin.t("searchingEntireVault");
							this.searchCurrent = progress.current;
							this.searchTotal = progress.total;
							this.updateSearchProgressDisplay();
						}
					);

				this.groups = [
					{
						name: this.plugin.t("entireVaultGroup"),
						folders: null,
						results
					}
				];

				return;
			}

			const folders = this.getSelectedFolderList();

			if (
				this.processingMode === "separate" &&
				folders.length > 1
			) {
				const groups: SearchGroup[] = [];

				for (const folder of folders) {
					const results =
						await this.plugin.searchConcept(
							concept,
							[folder],
							(progress) => {
								this.searchPhase =
									this.plugin.t("searchingFolder")
										.replace("{folder}", folder);
								this.searchCurrent = progress.current;
								this.searchTotal = progress.total;
								this.updateSearchProgressDisplay();
							}
						);

					groups.push({
						name: folder,
						folders: [folder],
						results
					});
				}

				this.groups = groups;
			} else {
				const results =
					await this.plugin.searchConcept(
						concept,
						folders,
						(progress) => {
							this.searchPhase = this.plugin.t("searchingSelectedScope");
							this.searchCurrent = progress.current;
							this.searchTotal = progress.total;
							this.updateSearchProgressDisplay();
						}
					);

				this.groups = [
					{
						name: folders.join(" + "),
						folders,
						results
					}
				];
			}
		} finally {
			this.isSearching = false;
			this.searchPhase = "";
			this.searchCurrent = 0;
			this.searchTotal = 0;
			this.render();
		}
	}

	private toggleCrossReferenceMode() {
		this.crossReferenceMode =
			!this.crossReferenceMode;

		if (!this.crossReferenceMode) {
			this.crossReferencePlan = null;
			this.crossReferenceError = "";
			this.crossReferenceSearching = false;
		}

		this.render();
	}

	private async searchCrossReferences() {
		if (this.crossSelectedPaths.size < 2) {
			new Notice(this.plugin.t("selectAtLeastTwo"));
			return;
		}

		const requestedPaths =
			Array.from(this.crossSelectedPaths);
		this.crossReferenceSearching = true;
		this.crossReferencePlan = null;
		this.crossReferenceError = "";
		this.render();

		try {
			const plan =
				await this.plugin.previewCrossReferenceIndex(
					requestedPaths
				);

			if (
				requestedPaths.length !== this.crossSelectedPaths.size ||
				requestedPaths.some(
					(path) => !this.crossSelectedPaths.has(path)
				)
			) {
				return;
			}

			this.crossReferencePlan = plan;
		} catch (error) {
			this.crossReferenceError =
				`${this.plugin.t("crossReferenceSearchFailed")} ` +
				`${error instanceof Error ? error.message : ""}`;
		} finally {
			this.crossReferenceSearching = false;
			this.render();
		}
	}

	private async generateCrossReferences() {
		const plan = this.crossReferencePlan;

		if (
			!plan ||
			(plan.documentCount === 0 && plan.blockCount === 0)
		) {
			return;
		}

		this.crossReferenceSearching = true;
		this.render();

		try {
			await this.plugin.generateCrossReferenceIndex(
				Array.from(this.crossSelectedPaths)
			);
		} finally {
			this.crossReferenceSearching = false;
			this.render();
		}
	}

	private processConcept() {
		if (!this.concept || this.groups.length === 0) {
			new Notice(this.plugin.t("searchFirst"));
			return;
		}

		const options: ProcessOptions = {
			createLinks: this.createLinks,
			createMaster: this.createMaster,
			addHashtag: this.addHashtag,
			masterUpdateMode: this.masterUpdateMode
		};

		if (
			!options.createLinks &&
			!options.createMaster &&
			!options.addHashtag
		) {
			new Notice(this.plugin.t("nothingEnabled"));
			return;
		}

		new ConfirmProcessModal(
			this.plugin,
			this.concept,
			this.groups,
			options,
			(masterPageName) => {
				void this.runProcessing(options, masterPageName);
			}
		).open();
	}

	private async runProcessing(
		options: ProcessOptions,
		masterPageName: string
	) {
		this.masterPageName = masterPageName;
		this.isProcessing = true;
		this.progressPhase = this.plugin.t("starting");
		this.progressCurrent = 0;
		this.progressTotal = 0;
		this.progressFilePath = "";
		this.render();

		try {
			const summary =
				await this.plugin.processConcept(
					this.concept,
					this.groups,
					options,
					masterPageName,
					(progress) => {
						this.progressPhase = progress.phase;
						this.progressCurrent = progress.current;
						this.progressTotal = progress.total;
						this.progressFilePath = progress.filePath ?? "";
						this.updateProcessingProgressDisplay();
					}
				);

			new Notice(
				`${this.plugin.t("processingComplete")}\n` +
					`${this.plugin.t("filesModified")}: ${summary.filesModified}\n` +
					`${this.plugin.t("wikilinksCreated")}: ${summary.wikilinksCreated}\n` +
					`${this.plugin.t("hashtagsAdded")}: ${summary.hashtagsAdded}\n` +
					`${this.plugin.t("masterPagesCreated")}: ${summary.masterPagesCreated}\n` +
					`${this.plugin.t("masterPagesUpdated")}: ${summary.masterPagesUpdated}\n` +
					`${this.plugin.t("globalIndexesCreated")}: ${summary.globalIndexesCreated}\n` +
					`${this.plugin.t("globalIndexesUpdated")}: ${summary.globalIndexesUpdated}`,
				10000
			);

			await this.runSearchFromView(this.concept);
		} catch (error) {
			console.error(
				"[Concept Indexer] Processing failed",
				error
			);

			new Notice(
				`${this.plugin.t("processingFailed")} ` +
				`${error instanceof Error ? error.message : ""}`,
				8000
			);
		} finally {
			this.isProcessing = false;
			this.progressPhase = "";
			this.progressCurrent = 0;
			this.progressTotal = 0;
			this.progressFilePath = "";
			this.render();
		}
	}

	private updateSearchProgressDisplay() {
		if (this.searchProgressLabel) {
			this.searchProgressLabel.textContent =
				`${this.searchPhase} ` +
				(this.searchTotal > 0
					? `${this.searchCurrent}/${this.searchTotal}`
					: "");
		}

		if (this.searchProgressBar) {
			this.searchProgressBar.max =
				Math.max(this.searchTotal, 1);
			this.searchProgressBar.value =
				this.searchCurrent;
			this.searchProgressBar.hidden =
				this.searchTotal <= 0;
		}
	}

	private updateProcessingProgressDisplay() {
		if (this.processingProgressLabel) {
			this.processingProgressLabel.textContent =
				`${this.progressPhase} ` +
				(this.progressTotal > 0
					? `${this.progressCurrent}/${this.progressTotal}`
					: "");
		}

		if (this.processingProgressBar) {
			this.processingProgressBar.max =
				Math.max(this.progressTotal, 1);
			this.processingProgressBar.value =
				this.progressCurrent;
			this.processingProgressBar.hidden =
				this.progressTotal <= 0;
		}

		if (this.processingProgressFile) {
			this.processingProgressFile.textContent =
				this.progressFilePath
					? `${this.plugin.t("processingFile")}: ${this.progressFilePath}`
					: "";
			this.processingProgressFile.hidden = !this.progressFilePath;
		}
	}

	private async renderCrossReferenceScope(
		container: HTMLElement
	) {
		const candidates =
			await this.plugin.getExistingMasterPageCandidates();
		const list = container.createDiv();
		list.style.marginBottom = "8px";

		if (candidates.length === 0) {
			list.createEl("p", {
				text: this.plugin.t("noMasterPages")
			});
			return;
		}

		const grouped = new Map<string, MasterPageCandidate[]>();
		for (const candidate of candidates) {
			const group = grouped.get(candidate.scope) ?? [];
			group.push(candidate);
			grouped.set(candidate.scope, group);
		}

		for (const [scope, group] of grouped) {
			const heading = list.createEl("strong", {
				text: scope || this.plugin.t("allVault")
			});
			heading.style.display = "block";
			heading.style.margin = "6px 0 2px 0";

			for (const candidate of group) {
				const row = list.createEl("label");
				row.style.display = "block";
				row.style.margin = "4px 0 4px 12px";

				const checkbox = row.createEl("input", {
					type: "checkbox"
				});
				checkbox.checked = this.crossSelectedPaths.has(
					candidate.file.path
				);
				checkbox.disabled =
					this.crossSelectedScope !== "" &&
					candidate.scope !== this.crossSelectedScope &&
					!checkbox.checked;

				row.appendText(` ${candidate.concept}`);

				checkbox.addEventListener("change", () => {
					if (checkbox.checked) {
						if (!this.crossSelectedScope) {
							this.crossSelectedScope = candidate.scope;
						}

						if (
							candidate.scope !== this.crossSelectedScope
						) {
							checkbox.checked = false;
							return;
						}

						this.crossSelectedPaths.add(
							candidate.file.path
						);
					} else {
						this.crossSelectedPaths.delete(
							candidate.file.path
						);

						if (this.crossSelectedPaths.size === 0) {
							this.crossSelectedScope = "";
						}
					}

					this.crossReferencePlan = null;
					this.crossReferenceError = "";
					this.render();
				});
			}
		}
	}

	private renderCrossReferenceResults(
		container: HTMLElement
	) {
		const controls = container.createDiv();
		controls.style.display = "flex";
		controls.style.gap = "6px";
		controls.style.margin = "6px 0 8px 0";

		const searchButton = controls.createEl("button", {
			text: this.plugin.t("searchCrossReferences")
		});
		searchButton.addClass("mod-cta");
		searchButton.disabled =
			this.crossSelectedPaths.size < 2 ||
			this.crossReferenceSearching;
		searchButton.style.flex = "1";
		searchButton.addEventListener("click", () => {
			void this.searchCrossReferences();
		});

		const generateButton = controls.createEl("button", {
			text: this.plugin.t("generateCrossReferences")
		});
		generateButton.disabled =
			!this.crossReferencePlan ||
			(this.crossReferencePlan.documentCount === 0 &&
				this.crossReferencePlan.blockCount === 0) ||
			this.crossReferenceSearching;
		generateButton.style.flex = "1";
		generateButton.addEventListener("click", () => {
			void this.generateCrossReferences();
		});

		const results = container.createDiv();
		results.style.margin = "8px 0";

		if (this.crossReferenceSearching) {
			results.createEl("p", {
				text: this.plugin.t("searching")
			});
			return;
		}

		if (this.crossReferenceError) {
			results.createEl("p", {
				text: this.crossReferenceError
			});
			return;
		}

		const plan = this.crossReferencePlan;

		if (!plan) {
			return;
		}

		results.createEl("p", {
			text:
				`${this.plugin.t("documentsRelated")}: ` +
				`${plan.documentCount}`
		});
		results.createEl("p", {
			text:
				`${this.plugin.t("blocksRelated")}: ` +
				`${plan.blockCount}`
		});

		if (
			plan.documentCount === 0 &&
			plan.blockCount === 0
		) {
			results.createEl("p", {
				text: this.plugin.t("noCrossReferenceMatches")
			});
			return;
		}

		const renderResultSection = (
			title: string,
			items: Array<{ path: string; label: string }>
		) => {
			results.createEl("strong", { text: title });
			const list = results.createEl("ul");
			list.style.margin = "2px 0 8px 18px";

			for (const item of items) {
				const row = list.createEl("li");
				const link = row.createEl("a", {
					text: item.label,
					href: "#"
				});
				link.addEventListener("click", (event) => {
					event.preventDefault();
					void this.app.workspace.openLinkText(
						item.path,
						"",
						false
					);
				});
			}
		};

		renderResultSection(
			this.plugin.t("documentsRelated"),
			plan.documents
		);
		renderResultSection(
			this.plugin.t("blocksRelated"),
			plan.blocks
		);
	}

	private async render() {
		const container =
			this.containerEl.children[1] as HTMLElement;

		container.empty();
		this.searchProgressLabel = null;
		this.searchProgressBar = null;
		this.processingProgressLabel = null;
		this.processingProgressBar = null;
		this.processingProgressFile = null;
		container.style.padding = "8px 10px";

		const header = container.createDiv();
		header.style.display = "flex";
		header.style.alignItems = "center";
		header.style.gap = "8px";
		header.style.marginBottom = "8px";

		const logo = header.createEl("img", {
			attr: {
				src: this.plugin.getLogoResourcePath(),
				alt: this.plugin.t("title")
			}
		});
		logo.style.display = "block";
		logo.style.flex = "1";
		logo.style.minWidth = "0";
		logo.style.width = "100%";
		logo.style.height = "auto";

		const modeRow = container.createDiv();
		modeRow.style.display = "flex";
		modeRow.style.gap = "8px";
		modeRow.style.marginBottom = "10px";

		const indexModeButton = modeRow.createEl("button", {
			text: this.plugin.t("indexMode")
		});
		indexModeButton.style.flex = "1";
		if (!this.crossReferenceMode) {
			indexModeButton.addClass("mod-cta");
		}
		indexModeButton.addEventListener("click", () => {
			if (this.crossReferenceMode) {
				this.toggleCrossReferenceMode();
			}
		});

		const crossModeButton = modeRow.createEl("button", {
			text: this.plugin.t("crossReferences")
		});
		crossModeButton.style.flex = "1";
		if (this.crossReferenceMode) {
			crossModeButton.addClass("mod-cta");
		}
		crossModeButton.addEventListener("click", () => {
			if (!this.crossReferenceMode) {
				this.toggleCrossReferenceMode();
			}
		});

		const settingsButton = modeRow.createEl("button", {
			attr: {
				"aria-label": this.plugin.t("settingsTitle")
			}
		});
		settingsButton.title = this.plugin.t("settingsTitle");
		settingsButton.style.flex = "0 0 auto";
		setIcon(settingsButton, "settings");
		settingsButton.addEventListener("click", () => {
			this.plugin.openSettings();
		});

		if (this.crossReferenceMode) {
			await this.renderCrossReferenceScope(container);
			this.renderCrossReferenceResults(container);
			return;
		}

		let conceptInput = this.concept;

		const conceptRow = container.createDiv();
		conceptRow.style.display = "flex";
		conceptRow.style.gap = "6px";
		conceptRow.style.alignItems = "center";
		conceptRow.style.marginBottom = "8px";

		const input = conceptRow.createEl("input", {
			type: "text",
			placeholder: this.plugin.t("exampleConcept")
		});
		input.value = this.concept;
		input.style.flex = "1";
		input.style.minWidth = "0";

		input.addEventListener("input", () => {
			conceptInput = input.value.trim();
			this.concept = input.value;
			this.persistUiState();
		});

		input.addEventListener("keydown", (event) => {
			if (event.key === "Enter") {
				event.preventDefault();
				void this.runSearchFromView(
					conceptInput
				);
			}
		});

		const useButton = conceptRow.createEl("button", {
			text: this.plugin.t("useShort")
		});
		useButton.title = this.plugin.t("useSelection");

		useButton.addEventListener("click", () => {
			const selected =
				this.getEditorSelection();

			if (!selected) {
				new Notice(this.plugin.t("noSelection"));
				return;
			}

			this.concept = selected;
			this.groups = [];
			this.persistUiState();
			this.render();
		});

		const searchButton = conceptRow.createEl("button", {
			text: this.plugin.t("search")
		});
		searchButton.addClass("mod-cta");
		searchButton.disabled =
			this.isSearching || this.isProcessing;

		searchButton.addEventListener("click", () => {
			this.scopeCollapsed = true;
			this.persistUiState();
			void this.runSearchFromView(
				conceptInput
			);
		});

		if (this.isSearching) {
			const box = container.createDiv();
			box.style.marginBottom = "8px";
			box.style.fontSize = "0.9em";

			this.searchProgressLabel = box.createSpan({
				text:
					`${this.searchPhase} ` +
					(this.searchTotal > 0
						? `${this.searchCurrent}/${this.searchTotal}`
						: "")
			});

			const searchProgress = box.createEl("progress");
			this.searchProgressBar = searchProgress;
			searchProgress.style.width = "calc(100% + 20px)";
			searchProgress.style.height = "14px";
			searchProgress.style.display = "block";
			searchProgress.style.marginTop = "4px";
			searchProgress.style.marginLeft = "-10px";
			this.updateSearchProgressDisplay();
		}

		const scopeHeader = container.createDiv();
		scopeHeader.style.display = "flex";
		scopeHeader.style.alignItems = "center";
		scopeHeader.style.justifyContent = "space-between";
		scopeHeader.style.margin = "4px 0";

		scopeHeader.createEl("strong", {
			text: this.plugin.t("scope")
		});

		const scopeToggle = scopeHeader.createEl("button", {
			text: this.scopeCollapsed ? "▸" : "▾"
		});
		scopeToggle.style.padding = "2px 8px";
		scopeToggle.title = this.plugin.t("collapseExpandScope");

		scopeToggle.addEventListener("click", () => {
			this.scopeCollapsed =
				!this.scopeCollapsed;

			this.persistUiState();
			this.render();
		});

		if (!this.scopeCollapsed) {
			const allVaultRow =
				container.createDiv();

			allVaultRow.style.display = "flex";
			allVaultRow.style.alignItems = "center";
			allVaultRow.style.gap = "6px";
			allVaultRow.style.margin = "2px 0 4px 0";

			const allVaultCheckbox =
				allVaultRow.createEl("input", {
					type: "checkbox"
				});

			allVaultCheckbox.checked =
				this.scopeAll;

			allVaultCheckbox.addEventListener(
				"change",
				() => {
					this.scopeAll =
						allVaultCheckbox.checked;

					if (this.scopeAll) {
						this.selectedFolders.clear();
					}

					this.groups = [];
					this.persistUiState();
					this.render();
				}
			);

			allVaultRow.createSpan({
				text: this.plugin.t("allVault")
			});

			const folderTree =
				container.createDiv({
					cls: "concept-indexer-folder-tree"
				});

			folderTree.style.marginBottom = "6px";

			this.renderFolderTree(
				folderTree,
				this.buildFolderTree()
			);

			if (
				!this.scopeAll &&
				this.selectedFolders.size > 1
			) {
				const modeRow =
					container.createDiv();

				modeRow.style.display = "flex";
				modeRow.style.alignItems = "center";
				modeRow.style.gap = "12px";
				modeRow.style.margin = "4px 0 8px 0";
				modeRow.style.fontSize = "0.9em";

				modeRow.createSpan({
					text: `${this.plugin.t("processing")}:`
				});

				const togetherLabel =
					modeRow.createEl("label");

				const togetherRadio =
					togetherLabel.createEl("input", {
						type: "radio"
					});

				togetherRadio.name =
					"concept-indexer-mode";

				togetherRadio.checked =
					this.processingMode === "together";

				togetherRadio.addEventListener(
					"change",
					() => {
						if (togetherRadio.checked) {
							this.processingMode =
								"together";

							this.groups = [];
							this.persistUiState();
							this.render();
						}
					}
				);

				togetherLabel.appendText(
					` ${this.plugin.t("together")}`
				);

				const separateLabel =
					modeRow.createEl("label");

				const separateRadio =
					separateLabel.createEl("input", {
						type: "radio"
					});

				separateRadio.name =
					"concept-indexer-mode";

				separateRadio.checked =
					this.processingMode === "separate";

				separateRadio.addEventListener(
					"change",
					() => {
						if (separateRadio.checked) {
							this.processingMode =
								"separate";

							this.groups = [];
							this.persistUiState();
							this.render();
						}
					}
				);

				separateLabel.appendText(
					` ${this.plugin.t("separate")}`
				);
			}
		}

		const optionsBlock = container.createDiv();

		const optionsHeader =
			optionsBlock.createEl("strong", {
				text: this.plugin.t("options")
			});
		optionsHeader.style.display = "block";
		optionsHeader.style.margin = "6px 0 4px 0";

		const optionsRow =
			optionsBlock.createDiv();

		optionsRow.style.display = "flex";
		optionsRow.style.flexWrap = "wrap";
		optionsRow.style.gap = "10px";
		optionsRow.style.marginBottom = "8px";
		optionsRow.style.fontSize = "0.9em";

		const addOption = (
			labelText: string,
			value: boolean,
			onChange: (value: boolean) => void
		) => {
			const label =
				optionsRow.createEl("label");

			const checkbox =
				label.createEl("input", {
					type: "checkbox"
				});

			checkbox.checked = value;

			checkbox.addEventListener(
				"change",
				() => {
					onChange(
						checkbox.checked
					);
				}
			);

			label.appendText(
				` ${labelText}`
			);
		};

		addOption(
			this.plugin.t("linksShort"),
			this.createLinks,
			(value) => {
				this.createLinks = value;
				this.persistUiState();
			}
		);

		addOption(
			this.plugin.t("masterShort"),
			this.createMaster,
			(value) => {
				this.createMaster = value;
				this.persistUiState();
			}
		);

		addOption(
			this.plugin.t("hashtagShort"),
			this.addHashtag,
			(value) => {
				this.addHashtag = value;
				this.persistUiState();
			}
		);

		new Setting(optionsBlock)
			.setName(this.plugin.t("updateMode"))
			.addDropdown((dropdown) => {
				dropdown
					.addOption(
						"expand",
						this.plugin.t("expandMode")
					)
					.addOption(
						"synchronize",
						this.plugin.t("synchronizeMode")
					)
					.setValue(this.masterUpdateMode)
					.onChange((value) => {
						this.masterUpdateMode =
							value as MasterUpdateMode;
						this.persistUiState();
					});
			});

		container.insertBefore(optionsBlock, scopeHeader);

		if (this.isProcessing) {
			const box = container.createDiv();
			box.style.margin = "6px 0 8px 0";
			box.style.fontSize = "0.9em";

			this.processingProgressLabel = box.createSpan({
				text:
					`${this.progressPhase} ` +
					(this.progressTotal > 0
						? `${this.progressCurrent}/${this.progressTotal}`
						: "")
			});

			const processingProgress = box.createEl("progress");
			this.processingProgressBar = processingProgress;
			processingProgress.style.width = "calc(100% + 20px)";
			processingProgress.style.height = "14px";
			processingProgress.style.display = "block";
			processingProgress.style.marginTop = "4px";
			processingProgress.style.marginLeft = "-10px";
			this.processingProgressFile = box.createDiv();
			this.processingProgressFile.style.marginTop = "4px";
			this.processingProgressFile.style.overflow = "hidden";
			this.processingProgressFile.style.textOverflow = "ellipsis";
			this.processingProgressFile.style.whiteSpace = "nowrap";
			this.updateProcessingProgressDisplay();
		}

		if (this.groups.length > 0) {
			const topProcessRow =
				container.createDiv();

			topProcessRow.style.marginBottom = "8px";

			const button =
				topProcessRow.createEl("button", {
					text: this.isProcessing
						? this.plugin.t("processingButton")
						: this.plugin.t("process")
				});

			button.addClass("mod-cta");
			button.style.width = "100%";
			button.disabled =
				this.isProcessing ||
				this.isSearching;

			button.addEventListener(
				"click",
				() => {
					if (
						!this.isProcessing &&
						!this.isSearching
					) {
						this.processConcept();
					}
				}
			);
		}

		if (this.groups.length > 0) {
			const accessRow =
				container.createDiv();

			accessRow.style.display = "flex";
			accessRow.style.gap = "6px";
			accessRow.style.marginBottom = "8px";

			const masterButton =
				accessRow.createEl("button", {
					text: this.plugin.t("openMaster")
				});

			masterButton.style.flex = "1";

			masterButton.addEventListener(
				"click",
				() => {
					void this.plugin.openCurrentMasterPage(
						this.concept,
						this.groups,
						this.masterPageName
					);
				}
			);

			const indexButton =
				accessRow.createEl("button", {
					text: this.plugin.t("openIndex")
				});

			indexButton.style.flex = "1";

			indexButton.addEventListener(
				"click",
				() => {
					void this.plugin.openCurrentGlobalIndex(
						this.concept,
						this.groups
					);
				}
			);
		}

		if (this.groups.length === 0) {
			const ready =
				container.createEl("p", {
					text: this.plugin.t("ready")
				});

			ready.style.margin = "6px 0";
			ready.style.opacity = "0.8";
			return;
		}

		const totalNotes = new Set(
			this.groups.flatMap((group) =>
				group.results.map(
					(result) =>
						result.file.path
				)
			)
		).size;

		const totalOccurrences =
			this.groups.reduce(
				(sum, group) =>
					sum +
					group.results.reduce(
						(groupSum, item) =>
							groupSum +
							item.occurrences,
						0
					),
				0
			);

		const resultHeader =
			container.createDiv();

		resultHeader.style.margin =
			"6px 0 4px 0";

		resultHeader.createEl("strong", {
			text: this.concept
		});

		resultHeader.createEl("div", {
			text:
				`${totalNotes} ${this.plugin.t("notes")} · ` +
				`${totalOccurrences} ${this.plugin.t("occurrences")}`
		}).style.fontSize = "0.9em";

		for (const group of this.groups) {
			if (
				this.processingMode ===
					"separate" &&
				this.groups.length > 1
			) {
				const groupOccurrences =
					group.results.reduce(
						(sum, item) =>
							sum +
							item.occurrences,
						0
					);

				const groupTitle =
					container.createEl("div", {
						text:
						`${group.name} · ` +
						`${group.results.length} ${this.plugin.t("notes")} · ` +
						`${groupOccurrences} ${this.plugin.t("occurrences")}`
					});

				groupTitle.style.fontWeight =
					"600";
				groupTitle.style.margin =
					"6px 0 2px 0";
				groupTitle.style.fontSize =
					"0.9em";
			}

			if (group.results.length === 0) {
				const empty =
					container.createEl("p", {
						text: this.plugin.t("noMatches")
					});

				empty.style.margin = "4px 0";
				continue;
			}

			const list =
				container.createEl("ul");

			list.style.margin = "2px 0 6px 0";
			list.style.paddingLeft = "18px";

			for (const result of group.results) {
				const item =
					list.createEl("li");

				item.style.margin =
					"1px 0";
				item.style.lineHeight =
					"1.25";

				const link =
					item.createEl("a", {
						text:
							result.file.path,
						href: "#"
					});

				link.addEventListener(
					"click",
					(event) => {
						event.preventDefault();

						void this.app.workspace
							.getLeaf(false)
							.openFile(
								result.file
							);
					}
				);

				item.appendText(
					` — ${result.occurrences}`
				);
			}
		}

		const bottomProcessRow =
			container.createDiv();

		bottomProcessRow.style.marginTop =
			"8px";

		const bottomButton =
			bottomProcessRow.createEl(
				"button",
				{
					text: this.isProcessing
						? this.plugin.t("processingButton")
						: this.plugin.t("process")
				}
			);

		bottomButton.addClass("mod-cta");
		bottomButton.style.width = "100%";
		bottomButton.disabled =
			this.isProcessing ||
			this.isSearching;

		bottomButton.addEventListener(
			"click",
			() => {
				if (
					!this.isProcessing &&
					!this.isSearching
				) {
					this.processConcept();
				}
			}
		);
	}

}

class CleanupConfirmModal extends Modal {
	private plugin: ConceptIndexerPlugin;
	private preview: CleanupPreview;
	private onConfirm: () => void;

	constructor(
		plugin: ConceptIndexerPlugin,
		preview: CleanupPreview,
		onConfirm: () => void
	) {
		super(plugin.app);
		this.plugin = plugin;
		this.preview = preview;
		this.onConfirm = onConfirm;
	}

	onOpen() {
		const { contentEl } = this;
		contentEl.createEl("h2", {
			text: this.plugin.t("confirmCleanup")
		});
		contentEl.createEl("p", {
			text: this.preview.masterPage
		});

		const counts = new Map<CleanupCategory, number>();
		for (const item of this.preview.items) {
			counts.set(
				item.category,
				(counts.get(item.category) ?? 0) + 1
			);
		}

		const list = contentEl.createEl("ul");
		list.createEl("li", {
			text:
				`${this.plugin.t("remove")}: ` +
				`${counts.get("remove") ?? 0}`
		});
		list.createEl("li", {
			text:
				`${this.plugin.t("keepShared")}: ` +
				`${counts.get("keepShared") ?? 0}`
		});
		list.createEl("li", {
			text:
				`${this.plugin.t("keepProtected")}: ` +
				`${counts.get("keepProtected") ?? 0}`
		});
		list.createEl("li", {
			text:
				`${this.plugin.t("conflict")}: ` +
				`${counts.get("conflict") ?? 0}`
		});

		const buttons = contentEl.createDiv();
		buttons.style.display = "flex";
		buttons.style.justifyContent = "flex-end";
		buttons.style.gap = "8px";
		buttons.style.marginTop = "16px";

		buttons.createEl("button", {
			text: this.plugin.t("cancel")
		}).addEventListener("click", () => this.close());

		const confirmButton = buttons.createEl("button", {
			text: this.plugin.t("executeCleanup")
		});
		confirmButton.addClass("mod-warning");
		confirmButton.addEventListener("click", () => {
			this.close();
			this.onConfirm();
		});
	}
}

class ConceptIndexerSettingTab extends PluginSettingTab {
	private plugin: ConceptIndexerPlugin;

	constructor(
		app: App,
		plugin: ConceptIndexerPlugin
	) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const { containerEl } = this;
		containerEl.empty();

		const logo = containerEl.createEl("img", {
			attr: {
				src: this.plugin.getLogoResourcePath(),
				alt: this.plugin.t("settingsTitle")
			}
		});
		logo.style.display = "block";
		logo.style.width = "100%";
		logo.style.height = "auto";
		logo.style.margin = "0 0 8px 0";

		const settings =
			this.plugin.getSettings();

		new Setting(containerEl)
			.setName(this.plugin.t("language"))
			.setDesc(this.plugin.t("languageDesc"))
			.addDropdown((dropdown) => {
				dropdown
					.addOption("en", "English")
					.addOption("es", "Español")
					.addOption("fr", "Français")
					.addOption("de", "Deutsch")
					.addOption("pt-BR", "Português (Brasil)")
					.addOption("pl", "Polski")
					.addOption("ja", "日本語")
					.addOption("zh-CN", "简体中文")
					.setValue(settings.language)
					.onChange(async (value) => {
						settings.language =
							value as LanguageCode;

						await this.plugin.updateSettings(
							settings
						);

						this.display();
						this.plugin.refreshViews();
					});
			});

		new Setting(containerEl)
			.setName(this.plugin.t("masterFolder"))
			.setDesc(
				this.plugin.t("masterFolderDesc")
			)
			.addText((text) => {
				text
					.setPlaceholder(
						DEFAULT_MASTER_FOLDER_NAME
					)
					.setValue(
						settings.masterFolder
					)
					.onChange(async (value) => {
						settings.masterFolder =
							value.trim() ||
							DEFAULT_MASTER_FOLDER_NAME;

						await this.plugin.updateSettings(
							settings
						);
					});
			});

		new Setting(containerEl)
			.setName(this.plugin.t("indexFilename"))
			.setDesc(
				this.plugin.t("indexFilenameDesc")
			)
			.addText((text) => {
				text
					.setPlaceholder(
						DEFAULT_GLOBAL_INDEX_FILE_NAME
					)
					.setValue(
						settings.globalIndexFileName
					)
					.onChange(async (value) => {
						settings.globalIndexFileName =
							value.trim() ||
							DEFAULT_GLOBAL_INDEX_FILE_NAME;

						await this.plugin.updateSettings(
							settings
						);
					});
			});

		new Setting(containerEl)
			.setName(this.plugin.t("ignoredFolders"))
			.setDesc(
				this.plugin.t("ignoredFoldersDesc")
			)
			.addTextArea((area) => {
				area
					.setPlaceholder(
						"Templates\nArchive\nExports"
					)
					.setValue(
						settings.ignoredFolders.join(
							"\n"
						)
					)
					.onChange(async (value) => {
						settings.ignoredFolders =
							value
								.split(/\r?\n/)
								.map((item) =>
									item.trim()
								)
								.filter(Boolean);

						await this.plugin.updateSettings(
							settings
						);
					});

				area.inputEl.rows = 6;
			});

		new Setting(containerEl)
			.setName(this.plugin.t("blacklistedConcepts"))
			.setDesc(
				this.plugin.t("blacklistedConceptsDesc")
			)
			.addTextArea((area) => {
				area
					.setPlaceholder(
						"Internal concept\nTemporary topic"
					)
					.setValue(
						settings.blacklistedConcepts.join(
							"\n"
						)
					)
					.onChange(async (value) => {
						settings.blacklistedConcepts =
							value
								.split(/\r?\n/)
								.map((item) => item.trim())
								.filter(Boolean);

						await this.plugin.updateSettings(
							settings
						);
					});

				area.inputEl.rows = 6;
			});

		const maintenanceHeading = containerEl.createEl("h3", {
			text: this.plugin.t("maintenance")
		});
		maintenanceHeading.style.marginTop = "24px";

		const analysisReport = containerEl.createDiv();
		analysisReport.style.marginTop = "8px";

		new Setting(containerEl)
			.setName(this.plugin.t("changeAnalysis"))
			.addButton((button) => {
				button
					.setButtonText(this.plugin.t("analyzeChanges"))
					.setCta()
					.onClick(async () => {
						analysisReport.empty();

						try {
							const analysis =
								await this.plugin.analyzeChanges();

							if (analysis.masters.length === 0) {
								analysisReport.createEl("p", {
									text: this.plugin.t("noChanges")
								});
								return;
							}

							for (const master of analysis.masters) {
								const section =
									analysisReport.createDiv();
								section.style.marginBottom = "14px";

								section.createEl("strong", {
									text:
										`${master.path} — ` +
										`${master.exists
											? this.plugin.t("existing")
											: this.plugin.t("deleted")}`
								});

								const list = section.createEl("ul");
								list.style.margin = "4px 0 0 18px";
								const addLine = (text: string) => {
									list.createEl("li", { text });
								};

								addLine(
									`${this.plugin.t("identifiers")}: ` +
									`${master.identifiers}`
								);
								addLine(
									`${this.plugin.t("hashtags")}: ` +
									`${master.hashtags}`
								);
								addLine(
									`${this.plugin.t("wikilinks")}: ` +
									`${master.wikilinks}`
								);
								addLine(
									`${this.plugin.t("sharedReferences")}: ` +
									`${master.sharedReferences}`
								);
								addLine(
									`${this.plugin.t("protectedElements")}: ` +
									`${master.protectedElements}`
								);
								addLine(
									`${this.plugin.t("pluginCreatedElements")}: ` +
									`${master.pluginCreatedElements}`
								);
							}

							if (analysis.sharedEntries.length > 0) {
								const heading =
									analysisReport.createEl("strong", {
										text: this.plugin.t("sharedReferences")
									});
								heading.style.display = "block";

								const list = analysisReport.createEl("ul");
								for (const entry of analysis.sharedEntries) {
									list.createEl("li", {
										text:
											`${entry.type}: ${entry.content} — ` +
											entry.masterPages.join(", ")
									});
								}
							}
						} catch (error) {
							analysisReport.createEl("p", {
								text:
									`${this.plugin.t("analysisFailed")} ` +
									`${error instanceof Error ? error.message : ""}`
							});
						}
					});
			});

		let cleanupSelect: HTMLSelectElement | null = null;
		const cleanupReport = containerEl.createDiv();
		cleanupReport.style.marginTop = "8px";

		new Setting(containerEl)
			.setName(this.plugin.t("cleanupPreview"))
			.addDropdown((dropdown) => {
				dropdown.addOption(
					"",
					this.plugin.t("selectMasterForCleanup")
				);
				cleanupSelect = dropdown.selectEl;
				cleanupSelect.disabled = true;
			})
			.addButton((button) => {
				button
					.setButtonText(this.plugin.t("previewCleanup"))
					.onClick(async () => {
						const masterPage = cleanupSelect?.value;

						if (!masterPage) {
							cleanupReport.empty();
							cleanupReport.createEl("p", {
								text: this.plugin.t("selectMasterForCleanup")
							});
							return;
						}

						cleanupReport.empty();

						try {
							const preview =
								await this.plugin.previewCleanup(masterPage);
							const categoryLabels: Record<CleanupCategory, string> = {
								remove: this.plugin.t("remove"),
								keepShared: this.plugin.t("keepShared"),
								keepProtected: this.plugin.t("keepProtected"),
								conflict: this.plugin.t("conflict")
							};
							const typeLabels: Record<ChangeType, string> = {
								identifier: this.plugin.t("identifiers"),
								hashtag: this.plugin.t("hashtags"),
								wikilink: this.plugin.t("wikilinks")
							};
							const categoryCounts = new Map<CleanupCategory, number>();
							const typeCounts = new Map<ChangeType, number>();

							for (const item of preview.items) {
								categoryCounts.set(
									item.category,
									(categoryCounts.get(item.category) ?? 0) + 1
								);
								typeCounts.set(
									item.type,
									(typeCounts.get(item.type) ?? 0) + 1
								);
							}

							cleanupReport.createEl("strong", {
								text: `${this.plugin.t("cleanupPreview")}: ${masterPage}`
							});

							const summary = cleanupReport.createEl("ul");
							for (const category of [
								"remove",
								"keepShared",
								"keepProtected",
								"conflict"
							] as CleanupCategory[]) {
								summary.createEl("li", {
									text:
										`${categoryLabels[category]}: ` +
										`${categoryCounts.get(category) ?? 0}`
								});
							}

							const typeSummary = cleanupReport.createEl("ul");
							for (const type of [
								"identifier",
								"hashtag",
								"wikilink"
							] as ChangeType[]) {
								typeSummary.createEl("li", {
									text:
										`${typeLabels[type]}: ` +
										`${typeCounts.get(type) ?? 0}`
								});
							}

							const conflicts = preview.items.filter(
								(item) => item.category === "conflict"
							);

							if (conflicts.length > 0) {
								cleanupReport.createEl("strong", {
									text: this.plugin.t("cleanupConflicts")
								});
								const conflictList = cleanupReport.createEl("ul");

								for (const conflict of conflicts) {
									conflictList.createEl("li", {
										text:
											`${conflict.document}: ${conflict.content}`
									});
								}
							}
						} catch (error) {
							cleanupReport.createEl("p", {
								text:
									`${this.plugin.t("analysisFailed")} ` +
									`${error instanceof Error ? error.message : ""}`
							});
						}
					});
			});

		new Setting(containerEl)
			.setName(this.plugin.t("executeCleanup"))
			.addButton((button) => {
				button
					.setButtonText(this.plugin.t("executeCleanup"))
					.setWarning()
					.onClick(async () => {
						const masterPage = cleanupSelect?.value;

						if (!masterPage) {
							cleanupReport.empty();
							cleanupReport.createEl("p", {
								text: this.plugin.t("selectMasterForCleanup")
							});
							return;
						}

						try {
							const preview =
								await this.plugin.previewCleanup(masterPage);

							new CleanupConfirmModal(
								this.plugin,
								preview,
								() => {
									void this.plugin
										.executeCleanup(masterPage)
										.catch((error) => {
											new Notice(
												`${this.plugin.t("analysisFailed")} ` +
												`${error instanceof Error ? error.message : ""}`,
												10000
											);
										});
								}
							).open();
						} catch (error) {
							cleanupReport.empty();
							cleanupReport.createEl("p", {
								text:
									`${this.plugin.t("analysisFailed")} ` +
									`${error instanceof Error ? error.message : ""}`
							});
						}
					});
			});

		void this.plugin.getRegisteredChangeMasterPages()
			.then((masterPages) => {
				if (!cleanupSelect) {
					return;
				}

				cleanupSelect.options.length = 0;
				cleanupSelect.add(
					new Option(
						this.plugin.t("selectMasterForCleanup"),
						""
					)
				);

				for (const masterPage of masterPages) {
					cleanupSelect.add(
						new Option(masterPage, masterPage)
					);
				}

				cleanupSelect.disabled = masterPages.length === 0;
			})
			.catch((error) => {
				cleanupReport.createEl("p", {
					text:
						`${this.plugin.t("analysisFailed")} ` +
						`${error instanceof Error ? error.message : ""}`
				});
			});

		const documentationHeading = containerEl.createEl("h3", {
			text: this.plugin.t("documentation")
		});
		documentationHeading.style.marginTop = "24px";

		new Setting(containerEl)
			.setName(this.plugin.t("documentation"))
			.addButton((button) => {
				button
					.setButtonText(this.plugin.t("openManual"))
					.onClick(() => {
						const language =
							settings.language === "es" ? "es" : "en";
						const url =
							`https://corrosionlabs.github.io/documentation/concept-indexer-v2/?lang=${language}`;

						window.open(url, "_blank");
					});
			});
	}
}

export default class ConceptIndexerPlugin extends Plugin {
	private lastMarkdownView: MarkdownView | null = null;
	private data: PluginData = structuredClone(
		DEFAULT_DATA
	);

	async onload() {
		console.log("Concept Indexer loaded");

		await this.loadPluginData();
		await this.registerPluginIcon();
		this.captureActiveMarkdownView();

		this.registerEvent(
			this.app.workspace.on(
				"active-leaf-change",
				() => {
					this.captureActiveMarkdownView();
				}
			)
		);

		this.registerView(
			VIEW_TYPE_CONCEPT_INDEXER,
			(leaf) =>
				new ConceptIndexerView(
					leaf,
					this
				)
		);

		this.addCommand({
			id: "open-concept-indexer",
			name: this.t("openCommand"),
			callback: () => {
				void this.activateView();
			}
		});

		this.addRibbonIcon(
			"concept-indexer-icon",
			this.t("title"),
			() => {
				void this.activateView();
			}
		);

		this.addSettingTab(
			new ConceptIndexerSettingTab(
				this.app,
				this
			)
		);
	}

	private async loadPluginData() {
		const loaded =
			(await this.loadData()) as Partial<PluginData> | null;

		this.data = {
			ui: {
				...DEFAULT_DATA.ui,
				...(loaded?.ui ?? {})
			},
			settings: {
				...DEFAULT_DATA.settings,
				...(loaded?.settings ?? {}),
				language:
					(loaded?.settings?.language as LanguageCode | undefined) ??
					DEFAULT_DATA.settings.language,
				ignoredFolders:
					loaded?.settings?.ignoredFolders ??
					DEFAULT_DATA.settings.ignoredFolders,
				blacklistedConcepts:
					loaded?.settings?.blacklistedConcepts ??
					DEFAULT_DATA.settings.blacklistedConcepts
			}
		};
	}

	getUiState(): PersistedUiState {
		return {
			...this.data.ui,
			selectedFolders: [
				...this.data.ui.selectedFolders
			]
		};
	}

	async updateUiState(
		state: PersistedUiState
	) {
		this.data.ui = {
			...state,
			selectedFolders: [
				...state.selectedFolders
			]
		};

		await this.saveData(this.data);
	}

	t(
		key: TranslationKey
	): string {
		const language =
			this.data.settings.language;

		return (
			TRANSLATIONS[language]?.[key] ??
			TRANSLATIONS.en[key]
		);
	}

	openSettings() {
		const setting = (
			this.app as App & {
				setting?: {
					open(): void;
					openTabById(id: string): void;
				};
			}
		).setting;

		if (!setting) {
			return;
		}

		setting.open();
		setting.openTabById(this.manifest.id);
	}

	getSettings(): PluginSettings {
		return {
			...this.data.settings,
			ignoredFolders: [
				...this.data.settings.ignoredFolders
			],
			blacklistedConcepts: [
				...this.data.settings.blacklistedConcepts
			]
		};
	}

	private getChangeLogPath(): string {
		return `${this.getMasterFolderName()}/changes.json`;
	}

	private parseChangeLog(raw: string): ChangeLog {
		let parsed: unknown;

		try {
			parsed = JSON.parse(raw);
		} catch (_error) {
			throw new Error("The Concept Indexer change log is not valid JSON.");
		}

		if (
			!parsed ||
			typeof parsed !== "object" ||
			(parsed as { version?: unknown }).version !== 1 ||
			!Array.isArray((parsed as { entries?: unknown }).entries)
		) {
			throw new Error("The Concept Indexer change log has an invalid format.");
		}

		const entries = (parsed as { entries: unknown[] }).entries;
		const validTypes = new Set<ChangeType>([
			"wikilink",
			"hashtag",
			"identifier"
		]);

		for (const entry of entries) {
			if (
				!entry ||
				typeof entry !== "object" ||
				!validTypes.has((entry as { type?: ChangeType }).type as ChangeType) ||
				typeof (entry as { document?: unknown }).document !== "string" ||
				typeof (entry as { content?: unknown }).content !== "string" ||
				!Array.isArray((entry as { masterPages?: unknown }).masterPages) ||
				!(entry as { masterPages: unknown[] }).masterPages.every(
					(masterPage) => typeof masterPage === "string"
				) ||
				typeof (entry as { created?: unknown }).created !== "boolean"
			) {
				throw new Error("The Concept Indexer change log contains an invalid entry.");
			}
		}

		return {
			version: 1,
			entries: entries.map((entry) => {
				const validEntry = entry as ChangeLogEntry;
				return {
					type: validEntry.type,
					document: validEntry.document,
					content: validEntry.content,
					masterPages: [...validEntry.masterPages],
					created: validEntry.created
				};
			})
		};
	}

	private async readChangeLog(): Promise<ChangeLog> {
		const path = this.getChangeLogPath();
		const file = this.app.vault.getAbstractFileByPath(path);

		if (!file) {
			return {
				version: 1,
				entries: []
			};
		}

		if (!(file instanceof TFile)) {
			throw new Error("The Concept Indexer change log path is not a file.");
		}

		return this.parseChangeLog(
			await this.app.vault.read(file)
		);
	}

	async analyzeChanges(): Promise<ChangeAnalysis> {
		const log = await this.readChangeLog();
		const masterPaths = new Set<string>();

		for (const entry of log.entries) {
			for (const masterPage of entry.masterPages) {
				masterPaths.add(masterPage);
			}
		}

		const masters = Array.from(masterPaths)
			.sort((a, b) => a.localeCompare(b))
			.map((path) => ({
				path,
				exists:
					this.app.vault.getAbstractFileByPath(path) instanceof TFile,
				identifiers: 0,
				hashtags: 0,
				wikilinks: 0,
				sharedReferences: 0,
				protectedElements: 0,
				pluginCreatedElements: 0
			}));

		const masterByPath = new Map(
			masters.map((master) => [master.path, master])
		);
		const sharedEntries: ChangeLogEntry[] = [];

		for (const entry of log.entries) {
			if (entry.masterPages.length > 1) {
				sharedEntries.push(entry);
			}

			for (const masterPage of entry.masterPages) {
				const master = masterByPath.get(masterPage);

				if (!master) {
					continue;
				}

				switch (entry.type) {
					case "identifier":
						master.identifiers++;
						break;
					case "hashtag":
						master.hashtags++;
						break;
					case "wikilink":
						master.wikilinks++;
						break;
				}

				if (entry.masterPages.length > 1) {
					master.sharedReferences++;
				}

				if (entry.created) {
					master.pluginCreatedElements++;
				} else {
					master.protectedElements++;
				}
			}
		}

		return { masters, sharedEntries };
	}

	async getRegisteredChangeMasterPages(): Promise<string[]> {
		const log = await this.readChangeLog();
		const masterPaths = new Set<string>();

		for (const entry of log.entries) {
			for (const masterPage of entry.masterPages) {
				masterPaths.add(masterPage);
			}
		}

		return Array.from(masterPaths).sort((a, b) =>
			a.localeCompare(b)
		);
	}

	async previewCleanup(
		masterPage: string
	): Promise<CleanupPreview> {
		const storedLog = await this.readChangeLog();
		const log: ChangeLog = {
			version: 1,
			entries: this.mergeChangeLogEntries(
				storedLog.entries,
				[]
			)
		};
		const items: CleanupPreviewItem[] = [];

		for (const entry of log.entries) {
			if (!entry.masterPages.includes(masterPage)) {
				continue;
			}

			const document =
				this.app.vault.getAbstractFileByPath(entry.document);
			let category: CleanupCategory;

			if (!(document instanceof TFile)) {
				category = "conflict";
			} else {
				const content = await this.app.vault.read(document);

				if (!content.includes(entry.content)) {
					category = "conflict";
				} else if (entry.masterPages.length > 1) {
					category = "keepShared";
				} else if (!entry.created) {
					category = "keepProtected";
				} else {
					category = "remove";
				}
			}

			items.push({
				...entry,
				masterPages: [...entry.masterPages],
				category
			});
		}

		return { masterPage, items };
	}

	private removeCleanupContent(
		text: string,
		entry: ChangeLogEntry
	): { text: string; removed: number } {
		if (entry.type === "wikilink") {
			const displayMatch = entry.content.match(
				/^\[\[[^|\]]+\|([^\]]+)\]\]$/
			);
			const replacement = displayMatch?.[1] ?? "";
			const occurrences = text.split(entry.content).length - 1;

			return {
				text: occurrences > 0
					? text.split(entry.content).join(replacement)
					: text,
				removed: occurrences
			};
		}

		const escaped = this.escapeRegex(entry.content);
		const tokenRegex = new RegExp(
			`(^|\\s)${escaped}(?=\\s|$)`,
			"g"
		);
		let removed = 0;
		const updated = text.replace(tokenRegex, (_match, prefix: string) => {
			removed++;
			return prefix;
		});

		return { text: updated, removed };
	}

	async executeCleanup(
		masterPage: string
	): Promise<void> {
		const preview = await this.previewCleanup(masterPage);
		const removable = preview.items.filter(
			(item) => item.category === "remove"
		);

		const storedLog = await this.readChangeLog();
		const log: ChangeLog = {
			version: 1,
			entries: this.mergeChangeLogEntries(
				storedLog.entries,
				[]
			)
		};

		const byDocument = new Map<string, CleanupPreviewItem[]>();
		for (const item of removable) {
			const items = byDocument.get(item.document) ?? [];
			items.push(item);
			byDocument.set(item.document, items);
		}

		const modified: Array<{
			file: TFile;
			original: string;
		}> = [];
		const detachedKeys = new Set<string>();
		const failures: string[] = [];

		for (const item of preview.items) {
			if (
				item.category === "keepShared" ||
				item.category === "keepProtected"
			) {
				detachedKeys.add(
					`${item.type}\u0000${item.document}\u0000${item.content}`
				);
			}
		}

		for (const [documentPath, items] of byDocument) {
			const file = this.app.vault.getAbstractFileByPath(
				documentPath
			);

			if (!(file instanceof TFile)) {
				failures.push(documentPath);
				continue;
			}

			let original: string;
			try {
				original = await this.app.vault.read(file);
			} catch (_error) {
				failures.push(documentPath);
				continue;
			}
			let updated = original;
			let valid = true;

			for (const item of items) {
				const result = this.removeCleanupContent(
					updated,
					item
				);

				if (result.removed === 0) {
					valid = false;
					break;
				}

				updated = result.text;
			}

			if (!valid) {
				failures.push(documentPath);
				continue;
			}

			try {
				await this.app.vault.modify(file, updated);
				modified.push({ file, original });

				for (const item of items) {
					detachedKeys.add(
						`${item.type}\u0000${item.document}\u0000${item.content}`
					);
				}
			} catch (_error) {
				failures.push(documentPath);
			}
		}

		if (modified.length > 0 || detachedKeys.size > 0) {
			const updatedLog: ChangeLog = {
				version: 1,
				entries: log.entries.flatMap((entry) => {
					const key =
						`${entry.type}\u0000${entry.document}\u0000${entry.content}`;

					if (!detachedKeys.has(key)) {
						return [entry];
					}

					const remainingMasters = entry.masterPages.filter(
						(path) => path !== masterPage
					);

					return remainingMasters.length > 0
						? [{ ...entry, masterPages: remainingMasters }]
						: [];
				})
			};

			try {
				await this.writeChangeLog(updatedLog);
			} catch (error) {
				for (const change of modified.reverse()) {
					await this.app.vault.modify(
						change.file,
						change.original
					);
				}

				throw error;
			}
		}

		if (failures.length > 0) {
			new Notice(
				`${this.t("cleanupPartial")}: ${failures.join(", ")}`,
				10000
			);
			return;
		}

		if (modified.length === 0 && detachedKeys.size === 0) {
			new Notice(this.t("cleanupNoRemovable"));
			return;
		}

		new Notice(this.t("cleanupCompleted"), 8000);
	}

	private mergeChangeLogEntries(
		base: ChangeLogEntry[],
		additional: ChangeLogEntry[]
	): ChangeLogEntry[] {
		const merged: ChangeLogEntry[] = [];

		for (const entry of [...base, ...additional]) {
			const existing = merged.find(
				(candidate) =>
					candidate.type === entry.type &&
					candidate.document === entry.document &&
					candidate.content === entry.content
			);

			if (existing) {
				existing.created =
					existing.created || entry.created;

				for (const masterPage of entry.masterPages) {
					if (!existing.masterPages.includes(masterPage)) {
						existing.masterPages.push(masterPage);
					}
				}
				continue;
			}

			merged.push({
				...entry,
				masterPages: [...entry.masterPages]
			});
		}

		return merged;
	}

	private async writeChangeLog(log: ChangeLog): Promise<void> {
		const path = this.getChangeLogPath();
		const folderPath = path.substring(0, path.lastIndexOf("/"));

		await this.ensureFolder(folderPath);

		const serialized =
			JSON.stringify(log, null, 2) + "\n";
		const existing =
			this.app.vault.getAbstractFileByPath(path);

		if (!(existing instanceof TFile)) {
			if (existing) {
				throw new Error("The Concept Indexer change log path is not a file.");
			}

			await this.app.vault.create(path, serialized);
			return;
		}

		const backupPath = `${path}.bak`;
		const backup =
			this.app.vault.getAbstractFileByPath(backupPath);
		const existingContent =
			await this.app.vault.read(existing);

		if (backup instanceof TFile) {
			await this.app.vault.modify(backup, existingContent);
		} else if (!backup) {
			await this.app.vault.create(backupPath, existingContent);
		} else {
			throw new Error("The Concept Indexer change log backup path is not a file.");
		}

		await this.app.vault.modify(existing, serialized);
	}

	private async recordChangeEntries(
		changeLog: ChangeLog,
		entries: ChangeLogEntry[]
	): Promise<void> {
		if (entries.length === 0) {
			return;
		}

		const latest = await this.readChangeLog();
		const merged: ChangeLog = {
			version: 1,
			entries: this.mergeChangeLogEntries(
				latest.entries,
				[...changeLog.entries, ...entries]
			)
		};

		await this.writeChangeLog(merged);
		changeLog.entries = merged.entries;
	}

	private async modifyDocumentWithChangeLog(
		file: TFile,
		original: string,
		updated: string,
		entries: ChangeLogEntry[],
		changeLog: ChangeLog
	): Promise<void> {
		if (original === updated) {
			await this.recordChangeEntries(changeLog, entries);
			return;
		}

		if (entries.length === 0) {
			throw new Error(
				`Cannot modify ${file.path} without a change-log entry.`
			);
		}

		await this.app.vault.modify(file, updated);

		try {
			await this.recordChangeEntries(changeLog, entries);
		} catch (error) {
			await this.app.vault.modify(file, original);
			throw error;
		}
	}

	getLogoResourcePath(): string {
		const pluginDirectory =
			this.manifest.dir ??
			`.obsidian/plugins/${this.manifest.id}`;

		return this.app.vault.adapter.getResourcePath(
			`${pluginDirectory}/assets/logo.svg`
		);
	}

	private async registerPluginIcon() {
		const pluginDirectory =
			this.manifest.dir ??
			`.obsidian/plugins/${this.manifest.id}`;
		const iconPath =
			`${pluginDirectory}/assets/icon.svg`;

		try {
			const svgContent =
				await this.app.vault.adapter.read(iconPath);

			addIcon(
				"concept-indexer-icon",
				svgContent
			);
		} catch (error) {
			console.error(
				"[Concept Indexer] Failed to load custom icon",
				error
			);
		}
	}

	async updateSettings(
		settings: PluginSettings
	) {
		this.data.settings = {
			...settings,
			ignoredFolders: [
				...settings.ignoredFolders
			],
			blacklistedConcepts: [
				...settings.blacklistedConcepts
			]
		};

		await this.saveData(this.data);
	}

	getMasterFolderName(): string {
		return (
			this.data.settings.masterFolder.trim() ||
			DEFAULT_MASTER_FOLDER_NAME
		);
	}

	getGlobalIndexFileName(): string {
		const value =
			this.data.settings.globalIndexFileName.trim() ||
			DEFAULT_GLOBAL_INDEX_FILE_NAME;

		return value.toLowerCase().endsWith(".md")
			? value
			: `${value}.md`;
	}

	isMasterFolderPath(path: string): boolean {
		const masterFolder =
			this.getMasterFolderName();

		return (
			path === masterFolder ||
			path.endsWith(`/${masterFolder}`)
		);
	}

	isIgnoredPath(path: string): boolean {
		const normalized =
			path.replace(/\\/g, "/");

		return this.data.settings.ignoredFolders.some(
			(folder) => {
				const clean =
					folder
						.trim()
						.replace(/^\/+|\/+$/g, "");

				if (!clean) {
					return false;
				}

				return (
					normalized === clean ||
					normalized.startsWith(
						`${clean}/`
					)
				);
			}
		);
	}

	refreshViews() {
		for (const leaf of this.app.workspace.getLeavesOfType(
			VIEW_TYPE_CONCEPT_INDEXER
		)) {
			const view = leaf.view;

			if (view instanceof ConceptIndexerView) {
				view.requestRender();
			}
		}
	}

	private captureActiveMarkdownView() {
		const view =
			this.app.workspace.getActiveViewOfType(
				MarkdownView
			);

		if (view) {
			this.lastMarkdownView = view;
		}
	}

	getEditorSelection(): string {
		const activeView =
			this.app.workspace.getActiveViewOfType(
				MarkdownView
			);

		if (activeView) {
			this.lastMarkdownView = activeView;
		}

		return (
			this.lastMarkdownView?.editor
				.getSelection()
				.trim() ?? ""
		);
	}

	private async activateView() {
		const leaf = this.getOrCreateRightLeaf();

		await leaf.setViewState({
			type: VIEW_TYPE_CONCEPT_INDEXER,
			active: true
		});

		this.app.workspace.revealLeaf(leaf);
	}

	private getOrCreateRightLeaf(): WorkspaceLeaf {
		const existingLeaves =
			this.app.workspace.getLeavesOfType(
				VIEW_TYPE_CONCEPT_INDEXER
			);

		if (existingLeaves.length > 0) {
			return existingLeaves[0];
		}

		const leaf =
			this.app.workspace.getRightLeaf(false);

		if (!leaf) {
			throw new Error(
				"Could not create the right sidebar pane."
			);
		}

		return leaf;
	}

	isMasterPage(path: string): boolean {
		const masterFolder =
			this.getMasterFolderName();

		return (
			path.startsWith(`${masterFolder}/`) ||
			path.includes(`/${masterFolder}/`)
		);
	}

	async getExistingMasterPageCandidates(): Promise<MasterPageCandidate[]> {
		const indexBase =
			this.getGlobalIndexFileName().replace(/\.md$/i, "");

		const files = this.app.vault
			.getMarkdownFiles()
			.filter((file) =>
				this.isMasterPage(file.path) &&
				file.basename !== indexBase
			);

		const candidates = await Promise.all(
			files.map(async (file) => {
				const content = await this.app.vault.read(file);

				if (!/^## References[ \t]*$/m.test(content)) {
					return null;
				}

				return {
					file,
					concept: file.basename,
					scope: this.getParentFolder(file.path)
				};
			})
		);

		return candidates
			.filter((candidate): candidate is MasterPageCandidate =>
				candidate !== null
			)
			.sort((a, b) =>
				a.scope.localeCompare(b.scope) ||
				a.concept.localeCompare(
					b.concept,
					undefined,
					{ sensitivity: "base" }
				)
			);
	}

	async generateCrossReferenceIndex(
		masterPaths: string[]
	): Promise<void> {
		try {
			const plan =
				await this.calculateCrossReferencePlan(masterPaths);

			const existing =
				this.app.vault.getAbstractFileByPath(
					plan.crossPath
				);

			if (existing instanceof TFile) {
				await this.app.vault.modify(
					existing,
					plan.content
				);
			} else {
				await this.ensureFolder(plan.scope);
				await this.app.vault.create(
					plan.crossPath,
					plan.content
				);
			}

			for (const file of plan.files) {
				await this.addCrossReferenceToMaster(
					file,
					plan.crossPath.replace(/\.md$/i, ""),
					plan.crossName
				);
			}

			new Notice(this.t("crossReferencesCreated"));
		} catch (error) {
			new Notice(
				`${this.t("crossReferenceSearchFailed")} ` +
				`${error instanceof Error ? error.message : ""}`
			);
		}
	}

	async previewCrossReferenceIndex(
		masterPaths: string[]
	): Promise<CrossReferencePlan> {
		return this.calculateCrossReferencePlan(masterPaths);
	}

	private async calculateCrossReferencePlan(
		masterPaths: string[]
	): Promise<CrossReferencePlan> {
		const files = masterPaths
			.map((path) =>
				this.app.vault.getAbstractFileByPath(path)
			)
			.filter((file): file is TFile => file instanceof TFile);

		if (files.length < 2) {
			throw new Error(this.t("selectAtLeastTwo"));
		}

		const scope = this.getParentFolder(files[0].path);

		if (
			files.some(
				(file) => this.getParentFolder(file.path) !== scope
			)
		) {
			throw new Error(this.t("crossReferenceScopeMismatch"));
		}

		const concepts = files
			.map((file) => file.basename)
			.sort((a, b) =>
				a.localeCompare(
					b,
					undefined,
					{ sensitivity: "base" }
				)
			);
		const crossName = concepts.join(" + ");
		const crossPath =
			`${scope ? `${scope}/` : ""}${crossName}.md`;
		const masterData = await Promise.all(
			files.map((file) =>
				this.readCrossReferenceMasterData(file)
			)
		);

		const commonDocuments = Array.from(
			masterData[0].documents.keys()
		)
			.filter((path) =>
				masterData.every((data) =>
					data.documents.has(path)
				)
			)
			.sort((a, b) => a.localeCompare(b));

		const commonBlocks = commonDocuments.flatMap(
			(path) => {
				const firstBlocks =
					masterData[0].documents.get(path)?.blocks ??
					new Map<string, string>();

				return Array.from(firstBlocks.keys())
					.filter((link) =>
						masterData.every((data) =>
							data.documents.get(path)?.blocks.has(link)
						)
					)
					.map((link) => ({
						link,
						label:
							masterData[0].documents
								.get(path)?.blocks.get(link) ??
								link
					}));
			}
		);

		const documents = commonDocuments.map((path) => {
			const label =
				masterData[0].documents.get(path)?.label ??
				path.split("/").pop() ??
				path;

			return { path, label };
		});
		const blocks = commonBlocks.map(
			(block) => ({
				path: block.link,
				label: block.label
			})
		);
		const documentLines = documents.map(
			(document) =>
				`- [[${document.path}|${document.label}]]`
		);
		const blockLines = blocks.map(
			(block) => `- [[${block.path}|${block.label}]]`
		);
		const content =
			`# ${crossName}\n\n` +
			`## ${this.t("documentsRelated")}\n\n` +
			`${documentLines.join("\n") || "_None._"}\n\n` +
			`## ${this.t("blocksRelated")}\n\n` +
			`${blockLines.join("\n") || "_None._"}\n`;

		return {
			files,
			scope,
			crossName,
			crossPath,
			content,
			documentCount: commonDocuments.length,
			blockCount: commonBlocks.length,
			documents,
			blocks
		};
	}

	private async readCrossReferenceMasterData(
		file: TFile
	): Promise<CrossReferenceMasterData> {
		const lines = (await this.app.vault.read(file)).split("\n");
		const documents = new Map<string, {
			label: string;
			blocks: Map<string, string>;
		}>();
		let currentDocument: {
			label: string;
			blocks: Map<string, string>;
		} | null = null;

		for (const line of lines) {
			const documentMatch = line.match(
				/^###\s+\[\[([^|\]]+)(?:\|([^\]]+))?\]\]/
			);

			if (documentMatch) {
				currentDocument = {
					label: documentMatch[2] ?? documentMatch[1],
					blocks: new Map<string, string>()
				};
				documents.set(documentMatch[1], currentDocument);
				continue;
			}

			if (!currentDocument) {
				continue;
			}

			const referenceMatch = line.match(
				/^[-*]\s+\[\[([^|\]]+)(?:\|([^\]]+))?\]\]/
			);

			if (!referenceMatch) {
				continue;
			}

			const target = referenceMatch[1];
			const blockMatch = target.match(
				/^(.+)#\^(ci-|citag-)([A-Za-z0-9-]+)$/i
			);

			if (blockMatch) {
				const blockKey =
					`${blockMatch[1]}#^${blockMatch[2]}` +
					blockMatch[3];

				currentDocument.blocks.set(
					blockKey,
					referenceMatch[2] ?? target
				);
			}
		}

		return { documents };
	}

	async searchConcept(
		concept: string,
		folders: string[] | null,
		onProgress?: (progress: ProgressUpdate) => void
	): Promise<SearchResult[]> {
		if (this.isConceptBlacklisted(concept)) {
			return [];
		}

		let markdownFiles =
			this.app.vault
				.getMarkdownFiles()
				.filter(
					(file) =>
						!this.isMasterPage(file.path) &&
						!this.isIgnoredPath(file.path)
				);

		if (folders) {
			markdownFiles = markdownFiles.filter(
				(file) =>
					folders.some(
						(folder) =>
							file.path.startsWith(
								`${folder}/`
							)
					)
			);
		}

		const results: SearchResult[] = [];

		let current = 0;

		onProgress?.({
			phase: "Searching...",
			current: 0,
			total: markdownFiles.length
		});

		for (const file of markdownFiles) {
			const content =
				await this.app.vault.cachedRead(
					file
				);

			const occurrences =
				this.countOccurrences(
					content,
					concept
				);

			if (occurrences > 0) {
				results.push({
					file,
					occurrences
				});
			}

			current++;

			onProgress?.({
				phase: "Searching...",
				current,
				total: markdownFiles.length
			});
		}

		results.sort(
			(a, b) =>
				b.occurrences - a.occurrences
		);

		return results;
	}

	async processConcept(
		concept: string,
		groups: SearchGroup[],
		options: ProcessOptions,
		masterPageName: string,
		onProgress?: (progress: ProgressUpdate) => void
	): Promise<ProcessSummary> {
		const summary: ProcessSummary = {
			filesModified: 0,
			wikilinksCreated: 0,
			hashtagsAdded: 0,
			masterPagesCreated: 0,
			masterPagesUpdated: 0,
			globalIndexesCreated: 0,
			globalIndexesUpdated: 0
		};

		if (this.isConceptBlacklisted(concept)) {
			return summary;
		}

		const changeLog = await this.readChangeLog();

		const hashtag =
			this.normalizeHashtag(concept);

		const masterTargets = new Map<
			string,
			{
				group: SearchGroup;
				path: string;
			}
		>();
		const effectiveMasterPageName = options.createMaster
			? masterPageName
			: concept;

		for (const group of groups) {
			if (options.createMaster) {
				const masterPath =
					this.getMasterPagePath(
						effectiveMasterPageName,
						group,
						groups.length
					);

				masterTargets.set(group.name, {
					group,
					path: masterPath
				});
			}
		}

		const modifiedFiles = new Set<string>();

		const processFiles = groups.flatMap(
			(group) => group.results
		);

		let processedFiles = 0;

		onProgress?.({
			phase: "Processing files...",
			current: 0,
			total: processFiles.length
		});

		for (const group of groups) {
			const masterPath =
				masterTargets.get(group.name)?.path ??
				this.getMasterPagePath(
					effectiveMasterPageName,
					group,
					groups.length
				);

			for (const result of group.results) {
				const file = result.file;

				if (this.isMasterPage(file.path)) {
					continue;
				}

				const original =
					await this.app.vault.read(file);

				let updated = original;
				let fileChanged = false;
				const changeEntries: ChangeLogEntry[] = [];

				if (options.createLinks) {
					const replacement =
						this.replaceConceptSafely(
							updated,
							concept,
							this.makeWikilinkTarget(
								masterPath,
								concept
							)
						);

					updated = replacement.text;

					if (replacement.count > 0) {
						summary.wikilinksCreated +=
							replacement.count;

						fileChanged = true;
					}

					for (const content of replacement.changes) {
						changeEntries.push({
							type: "wikilink",
							document: file.path,
							content,
							masterPages: [masterPath],
							created: true
						});
					}
				}

				if (options.addHashtag) {
					const hashtagInput = updated;
					const hashtagResult =
						this.addHashtagIfMissing(
							updated,
							hashtag
						);

					updated = hashtagResult.text;

					if (hashtagResult.added) {
						summary.hashtagsAdded++;
					}

					if (hashtagResult.text !== hashtagInput) {
						fileChanged = true;
					}

					for (const change of hashtagResult.changes) {
						changeEntries.push({
							type: "hashtag",
							document: file.path,
							content: change.content,
							masterPages: [masterPath],
							created: change.created
						});
					}
				}

				if (fileChanged || changeEntries.length > 0) {
					await this.modifyDocumentWithChangeLog(
						file,
						original,
						updated,
						changeEntries,
						changeLog
					);

					modifiedFiles.add(file.path);
				}

				processedFiles++;

				onProgress?.({
					phase: "Processing files...",
					current: processedFiles,
					total: processFiles.length
				});
			}
		}

		summary.filesModified =
			modifiedFiles.size;

		if (options.createMaster) {
			const indexFolders = new Set<string>();

			const masterTargetList =
				Array.from(masterTargets.values());

			let masterCurrent = 0;

			onProgress?.({
				phase: "Updating master pages...",
				current: 0,
				total: masterTargetList.length
			});

			for (const target of masterTargetList) {
				const status =
					await this.createOrUpdateMasterPage(
						concept,
						target.group,
						target.path,
						options.masterUpdateMode,
						changeLog,
						(progress) =>
							onProgress?.(progress)
					);

				if (status === "created") {
					summary.masterPagesCreated++;
				} else {
					summary.masterPagesUpdated++;
				}

				indexFolders.add(
					this.getParentFolder(target.path)
				);

				masterCurrent++;

				onProgress?.({
					phase: "Updating master pages...",
					current: masterCurrent,
					total: masterTargetList.length
				});
			}

			const indexFolderList =
				Array.from(indexFolders);

			let indexCurrent = 0;

			onProgress?.({
				phase: "Updating global index...",
				current: 0,
				total: indexFolderList.length
			});

			for (const folderPath of indexFolderList) {
				const indexStatus =
					await this.createOrUpdateGlobalIndex(
						folderPath
					);

				if (indexStatus === "created") {
					summary.globalIndexesCreated++;
				} else {
					summary.globalIndexesUpdated++;
				}

				indexCurrent++;

				onProgress?.({
					phase: "Updating global index...",
					current: indexCurrent,
					total: indexFolderList.length
				});
			}
		}

		return summary;
	}

	private getParentFolder(path: string): string {
		const slashIndex = path.lastIndexOf("/");

		if (slashIndex === -1) {
			return "";
		}

		return path.substring(0, slashIndex);
	}

	private async createOrUpdateGlobalIndex(
		folderPath: string
	): Promise<"created" | "updated"> {
		await this.ensureFolder(folderPath);

		const prefix = folderPath
			? `${folderPath}/`
			: "";

		const indexPath =
			`${prefix}${this.getGlobalIndexFileName()}`;

		const masterFiles =
			this.app.vault
				.getMarkdownFiles()
				.filter((file) => {
					if (file.path === indexPath) {
						return false;
					}

					const parent =
						this.getParentFolder(file.path);

					return parent === folderPath;
				});

		const entries: Array<{
			concept: string;
			path: string;
			notes: number;
		}> = [];

		for (const file of masterFiles) {
			const content =
				await this.app.vault.read(file);

			const headingMatch =
				content.match(/^#\s+(.+)$/m);

			const concept =
				headingMatch?.[1]?.trim() ||
				file.basename;

			const notes =
				(content.match(/^### \[\[/gm) ?? [])
					.length;

			entries.push({
				concept,
				path: file.path.replace(/\.md$/i, ""),
				notes
			});
		}

		entries.sort((a, b) =>
			a.concept.localeCompare(
				b.concept,
				undefined,
				{ sensitivity: "base" }
			)
		);

		const lines = entries.map(
			(entry) =>
				`- [[${entry.path}|${entry.concept}]]` +
					` — ${entry.notes} ` +
					`${entry.notes === 1 ? "note" : "notes"}`
		);

		const content =
			`# Concept Index\n\n` +
			`## Concepts\n\n` +
			`${lines.join("\n") || "_No concepts indexed._"}\n`;

		const existing =
			this.app.vault.getAbstractFileByPath(
				indexPath
			);

		if (existing instanceof TFile) {
			await this.app.vault.modify(
				existing,
				content
			);

			return "updated";
		}

		await this.app.vault.create(
			indexPath,
			content
		);

		return "created";
	}

	async openCurrentMasterPage(
		concept: string,
		groups: SearchGroup[],
		masterPageName = concept
	) {
		if (!concept || groups.length === 0) {
			new Notice(this.t("searchFirst"));
			return;
		}

		if (groups.length > 1) {
			new Notice(
				this.t("multipleMasters")
			);
			return;
		}

		const masterPath =
			this.getMasterPagePath(
				masterPageName,
				groups[0],
				groups.length
			);

		const file =
			this.app.vault.getAbstractFileByPath(
				masterPath
			);

		if (!(file instanceof TFile)) {
			new Notice(
				this.t("masterMissing")
			);
			return;
		}

		await this.app.workspace
			.getLeaf(false)
			.openFile(file);
	}

	async openCurrentGlobalIndex(
		concept: string,
		groups: SearchGroup[]
	) {
		if (!concept || groups.length === 0) {
			new Notice(this.t("searchFirst"));
			return;
		}

		if (groups.length > 1) {
			new Notice(
				this.t("multipleIndexes")
			);
			return;
		}

		const masterPath =
			this.getMasterPagePath(
				concept,
				groups[0],
				groups.length
			);

		const folderPath =
			this.getParentFolder(
				masterPath
			);

		const prefix = folderPath
			? `${folderPath}/`
			: "";

		const indexPath =
			`${prefix}${this.getGlobalIndexFileName()}`;

		const file =
			this.app.vault.getAbstractFileByPath(
				indexPath
			);

		if (!(file instanceof TFile)) {
			new Notice(
				this.t("indexMissing")
			);
			return;
		}

		await this.app.workspace
			.getLeaf(false)
			.openFile(file);
	}

	private getMasterPagePath(
		concept: string,
		group: SearchGroup,
		totalGroups: number
	): string {
		const safeName =
			this.sanitizeFileName(concept);

		return `${this.getMasterFolderName()}/${safeName}.md`;
	}

	private makeWikilinkTarget(
		masterPath: string,
		displayText: string
	): string {
		const withoutExtension =
			masterPath.replace(/\.md$/i, "");

		return `[[${withoutExtension}|${displayText}]]`;
	}

	private replaceConceptSafely(
		text: string,
		concept: string,
		wikilink: string
	): {
		text: string;
		count: number;
		changes: string[];
	} {
		const escaped =
			this.escapeRegex(concept);

		const regex =
			new RegExp(escaped, "gi");

		const lines = text.split("\n");
		const protectedContent =
			this.getProtectedContent(lines);
		let count = 0;
		const changes: string[] = [];

		const output = lines.map((line, index) => {
			if (protectedContent.protectedLines.has(index)) {
				return line;
			}

			const protectedRanges = [
				...(protectedContent.rangesByLine.get(index) ?? []),
				...(protectedContent.hashtagRangesByLine.get(index) ?? [])
			];

			let lastIndex = 0;
			let rebuilt = "";

			for (const match of line.matchAll(regex)) {
				const start = match.index ?? 0;
				const end = start + match[0].length;

				if (
					protectedRanges.some(
						(range) =>
							start >= range.start &&
							end <= range.end
					)
				) {
					continue;
				}

				rebuilt += line.slice(
					lastIndex,
					start
				);

				const matchedText = match[0];

				const target = wikilink.replace(
					/\|[^|\]]+\]\]$/,
					`|${matchedText}]]`
				);

				rebuilt += target;
				lastIndex = end;
				count++;
				changes.push(target);
			}

			if (lastIndex === 0) {
				return line;
			}

			rebuilt += line.slice(lastIndex);

			return rebuilt;
		});

		return {
			text: output.join("\n"),
			count,
			changes
		};
	}

	isConceptBlacklisted(concept: string): boolean {
		const normalizedConcept =
			concept.trim().toLocaleLowerCase();

		if (!normalizedConcept) {
			return false;
		}

		return this.data.settings.blacklistedConcepts.some(
			(item) =>
				item.trim().toLocaleLowerCase() ===
				normalizedConcept
		);
	}

	private getProtectedContent(lines: string[]): {
		protectedLines: Set<number>;
		rangesByLine: Map<number, Array<{
			start: number;
			end: number;
		}>>;
		hashtagRangesByLine: Map<number, Array<{
			start: number;
			end: number;
		}>>;
		excludedConceptRangesByLine: Map<number, Array<{
			start: number;
			end: number;
		}>>;
	} {
		const protectedLines = new Set<number>();
		const rangesByLine = new Map<number, Array<{
			start: number;
			end: number;
		}>>();
		const hashtagRangesByLine = new Map<number, Array<{
			start: number;
			end: number;
		}>>();
		const excludedConceptRangesByLine = new Map<number, Array<{
			start: number;
			end: number;
		}>>();

		let inFrontmatter = false;
		let inFence = false;
		let fenceCharacter = "";
		let fenceLength = 0;

		for (let index = 0; index < lines.length; index++) {
			const line = lines[index];
			const trimmed = line.trim();

			if (index === 0 && trimmed === "---") {
				inFrontmatter = true;
			}

			if (inFrontmatter) {
				protectedLines.add(index);

				if (index > 0 && trimmed === "---") {
					inFrontmatter = false;
				}

				continue;
			}

			const fenceMatch =
				trimmed.match(/^(`{3,}|~{3,})/);

			if (inFence) {
				protectedLines.add(index);

				if (
					fenceMatch &&
					fenceMatch[1][0] === fenceCharacter &&
					fenceMatch[1].length >= fenceLength
				) {
					inFence = false;
					fenceCharacter = "";
					fenceLength = 0;
				}

				continue;
			}

			if (fenceMatch) {
				protectedLines.add(index);
				inFence = true;
				fenceCharacter = fenceMatch[1][0];
				fenceLength = fenceMatch[1].length;
				continue;
			}

			if (
				/^<!doctype\s+html\b/i.test(trimmed) ||
				/^<html(?:\s|>)/i.test(trimmed)
			) {
				let htmlStart = index;
				let htmlEnd = index;

				while (htmlEnd < lines.length) {
					const possibleHtmlStart =
						lines[htmlEnd].trim();

					if (
						(
							htmlEnd > index &&
							/^<!doctype\s+html\b/i.test(
								possibleHtmlStart
							)
						) ||
						(
							htmlEnd > index &&
							/^<html(?:\s|>)/i.test(
								possibleHtmlStart
							)
						)
					) {
						htmlStart = htmlEnd;
					}

					if (/<\/html\s*>/i.test(lines[htmlEnd])) {
						break;
					}

					htmlEnd++;
				}

				if (htmlEnd < lines.length) {
					for (
						let htmlIndex = htmlStart;
						htmlIndex <= htmlEnd;
						htmlIndex++
					) {
						protectedLines.add(htmlIndex);
					}

					index = htmlEnd;
					continue;
				}
			}

			const ranges: Array<{
				start: number;
				end: number;
			}> = [];

			const patterns = [
				/\[\[[^\]]*?\]\]/g,
				/(`+)(.*?)\1/g,
				/\[[^\]]*?\]\([^)]+?\)/g
			];

			for (const pattern of patterns) {
				for (const match of line.matchAll(pattern)) {
					const start = match.index ?? 0;

					ranges.push({
						start,
						end: start + match[0].length
					});
				}
			}

			if (ranges.length > 0) {
				rangesByLine.set(index, ranges);
			}

			const hashtagRanges: Array<{
				start: number;
				end: number;
			}> = [];
			const hashtagPattern =
				/(^|\s)#[A-Za-z0-9_-]+(?=\s|$)/g;

			for (const match of line.matchAll(hashtagPattern)) {
				const prefixLength =
					match[1]?.length ?? 0;
				const start =
					(match.index ?? 0) + prefixLength;

				hashtagRanges.push({
					start,
					end: start + match[0].length - prefixLength
				});
			}

			if (hashtagRanges.length > 0) {
				hashtagRangesByLine.set(
					index,
					hashtagRanges
				);
			}

			const excludedConceptRanges =
				this.getConceptExcludedRanges(line);

			if (excludedConceptRanges.length > 0) {
				excludedConceptRangesByLine.set(
					index,
					excludedConceptRanges
				);
			}
		}

		return {
			protectedLines,
			rangesByLine,
			hashtagRangesByLine,
			excludedConceptRangesByLine
		};
	}

	private getConceptExcludedRanges(
		line: string
	): Array<{ start: number; end: number; }> {
		const ranges: Array<{
			start: number;
			end: number;
		}> = [];

		for (const match of line.matchAll(/(`+)(.*?)\1/g)) {
			const start = match.index ?? 0;

			ranges.push({
				start,
				end: start + match[0].length
			});
		}

		for (const match of line.matchAll(
			/(^|\s)#[A-Za-z0-9_-]+(?=\s|$)/g
		)) {
			const prefixLength =
				match[1]?.length ?? 0;
			const start =
				(match.index ?? 0) + prefixLength;

			ranges.push({
				start,
				end: start + match[0].length - prefixLength
			});
		}

		for (const match of line.matchAll(/\[\[([^\]]+)\]\]/g)) {
			const start = match.index ?? 0;
			const pipeIndex = match[1].indexOf("|");

			if (pipeIndex === -1) {
				ranges.push({
					start,
					end: start + match[0].length
				});
				continue;
			}

			ranges.push({
			start,
			end: start + pipeIndex + 3
			});
			ranges.push({
				start: start + match[0].length - 2,
				end: start + match[0].length
			});
		}

		return ranges;
	}

	private isRangeProtected(
		start: number,
		end: number,
		ranges: Array<{ start: number; end: number; }>
	): boolean {
		return ranges.some(
			(range) =>
				start >= range.start &&
				end <= range.end
		);
	}

	private hasUnprotectedMatch(
		line: string,
		regex: RegExp,
		ranges: Array<{ start: number; end: number; }>
	): boolean {
		regex.lastIndex = 0;

		for (const match of line.matchAll(regex)) {
			const start = match.index ?? 0;
			const end = start + match[0].length;

			if (!this.isRangeProtected(start, end, ranges)) {
				return true;
			}
		}

		return false;
	}

	private addHashtagIfMissing(
		text: string,
		hashtag: string
	): {
		text: string;
		added: boolean;
		changes: Array<{
			content: string;
			created: boolean;
		}>;
	} {
		if (!hashtag) {
			return {
				text,
				added: false,
				changes: []
			};
		}

		const lines = text.split("\n");
		let contentStart = 0;

		if (lines[0]?.trim() === "---") {
			for (let index = 1; index < lines.length; index++) {
				if (lines[index].trim() === "---") {
					contentStart = index + 1;
					break;
				}
			}
		}

		const isManagedTagLine = (line: string): boolean => {
			const tokens = line.trim().split(/\s+/);

			if (
				tokens.length === 0 ||
				!line.trim()
			) {
				return false;
			}

			return tokens.every(
				(token) =>
					/^#[A-Za-z0-9_-]+$/.test(token) ||
					/^\^(?:citag|ci)-[A-Za-z0-9-]+$/i.test(token)
			);
		};

		const managedLines: number[] = [];
		let scanIndex = contentStart;

		while (scanIndex < lines.length) {
			if (lines[scanIndex].trim() === "") {
				scanIndex++;
				continue;
			}

			if (!isManagedTagLine(lines[scanIndex])) {
				break;
			}

			managedLines.push(scanIndex);
			scanIndex++;
		}

		const tags: string[] = [];
		const tagKeys = new Set<string>();
		const blockIds: string[] = [];

		for (const lineIndex of managedLines) {
			for (const token of lines[lineIndex].trim().split(/\s+/)) {
				if (token.startsWith("#")) {
					const key = token.toLocaleLowerCase();

					if (!tagKeys.has(key)) {
						tagKeys.add(key);
						tags.push(token);
					}
				} else {
					blockIds.push(token);
				}
			}
		}

		const hashtagKey = `#${hashtag}`.toLocaleLowerCase();
		const hadExistingTag = tagKeys.has(hashtagKey);

		if (!hadExistingTag) {
			tags.push(`#${hashtag}`);
			tagKeys.add(hashtagKey);
		}

		const tagLine = [
			...tags,
			...blockIds
		].join(" ");
		const managedLineSet = new Set(managedLines);
		const remainingLines = lines.filter(
			(_line, index) => !managedLineSet.has(index)
		);
		const remainingContentStart =
			contentStart - managedLines.filter(
				(index) => index < contentStart
			).length;

		while (
			remainingContentStart < remainingLines.length &&
			remainingLines[remainingContentStart].trim() === ""
		) {
			remainingLines.splice(remainingContentStart, 1);
		}

		const before = remainingLines.slice(0, remainingContentStart);
		const after = remainingLines.slice(remainingContentStart);
		const output = [
			...before,
			...(tagLine ? [tagLine] : []),
			...(after.length > 0 ? ["", ...after] : [])
		];

		return {
			text: output.join("\n"),
			added: !hadExistingTag,
			changes: [{
				content: `#${hashtag}`,
				created: !hadExistingTag
			}]
		};
	}

	private async createOrUpdateMasterPage(
		concept: string,
		group: SearchGroup,
		masterPath: string,
		updateMode: MasterUpdateMode,
		changeLog: ChangeLog,
		onProgress?: (progress: ProgressUpdate) => void
	): Promise<"created" | "updated"> {
		const folderPath =
			masterPath.substring(
				0,
				masterPath.lastIndexOf("/")
			);

		await this.ensureFolder(folderPath);

		const freshResults =
			await this.searchConcept(
				concept,
				group.folders
			);

		const sections: string[] = [];
		const sourceResults = freshResults.filter(
			(result) =>
				result.file.path !== masterPath &&
				!this.isMasterPage(result.file.path)
		);
		let sourceCurrent = 0;

		onProgress?.({
			phase: "Updating master pages...",
			current: 0,
			total: sourceResults.length
		});

		for (const result of freshResults) {
			if (
				result.file.path === masterPath ||
				this.isMasterPage(result.file.path)
			) {
				continue;
			}

			onProgress?.({
				phase: "Updating master pages...",
				current: sourceCurrent + 1,
				total: sourceResults.length,
				filePath: result.file.path
			});

			const references =
				await this.ensureReferenceTargets(
					result.file,
					concept,
					masterPath,
					changeLog
				);

			const fileTarget =
				result.file.path.replace(
					/\.md$/i,
					""
				);

			const sectionLines = [
				`### [[${fileTarget}|${result.file.basename}]]` +
					` — ${result.occurrences} ` +
					`${result.occurrences === 1 ? "occurrence" : "occurrences"}`
			];

			if (references.length > 0) {
				for (const reference of references) {
					sectionLines.push(
						`- [[${reference.link}|${reference.label}]]`
					);

					if (reference.excerpt) {
						sectionLines.push(
							`  > ${reference.excerpt}`
						);
					}
				}
			}

			sections.push(
				sectionLines.join("\n")
			);

			sourceCurrent++;
			onProgress?.({
				phase: "Updating master pages...",
				current: sourceCurrent,
				total: sourceResults.length,
				filePath: result.file.path
			});
		}

		const existing =
			this.app.vault.getAbstractFileByPath(
				masterPath
			);

		let outputSections = sections;

		if (
			updateMode === "expand" &&
			existing instanceof TFile
		) {
			const existingContent =
				await this.app.vault.read(existing);

			outputSections =
				this.mergeMasterSections(
					existingContent,
					sections
				);
		}

		let content =
			`# ${concept}\n\n` +
			`## References\n\n` +
			`${outputSections.join("\n\n") || "_No references found._"}\n`;

		if (existing instanceof TFile) {
			content = this.preserveCrossReferenceSection(
				await this.app.vault.read(existing),
				content
			);

			await this.app.vault.modify(
				existing,
				content
			);

			return "updated";
		}

		await this.app.vault.create(
			masterPath,
			content
		);

		return "created";
	}

	private preserveCrossReferenceSection(
		existingContent: string,
		generatedContent: string
	): string {
		const lines = existingContent.split("\n");
		const headingIndex = lines.findIndex(
			(line) => line.trim() === "## Cross references"
		);

		if (headingIndex === -1) {
			return generatedContent;
		}

		const nextHeading = lines.findIndex(
			(line, index) =>
				index > headingIndex && /^##\s+/.test(line)
		);
		const section = lines
			.slice(
				headingIndex,
				nextHeading === -1 ? lines.length : nextHeading
			)
			.join("\n")
			.trim();

		const generatedLines =
			generatedContent.trimEnd().split("\n");
		const titleIndex = generatedLines.findIndex(
			(line) => /^#\s+/.test(line)
		);

		if (titleIndex === -1) {
			return `${generatedContent.trimEnd()}\n\n${section}\n`;
		}

		let insertAt = titleIndex + 1;

		while (
			insertAt < generatedLines.length &&
			generatedLines[insertAt].trim() === ""
		) {
			insertAt++;
		}

		generatedLines.splice(
			insertAt,
			0,
			"",
			...section.split("\n"),
			""
		);

		return `${generatedLines.join("\n")}\n`;
	}

	private async addCrossReferenceToMaster(
		file: TFile,
		crossTarget: string,
		crossName: string
	): Promise<void> {
		const content = await this.app.vault.read(file);
		const lines = content.split("\n");
		const linkLine = `- [[${crossTarget}|${crossName}]]`;
		const headingIndex = lines.findIndex(
			(line) => line.trim() === "## Cross references"
		);

		if (headingIndex === -1) {
			const titleIndex = lines.findIndex(
				(line) => /^#\s+/.test(line)
			);

			if (titleIndex === -1) {
				const suffix = content.endsWith("\n") ? "" : "\n";
				await this.app.vault.modify(
					file,
					`${content}${suffix}\n## Cross references\n\n${linkLine}\n`
				);
				return;
			}

			lines.splice(
				titleIndex + 1,
				0,
				"",
				"## Cross references",
				"",
				linkLine
			);

			await this.app.vault.modify(file, lines.join("\n"));
			return;
		}

		const nextHeading = lines.findIndex(
			(line, index) =>
				index > headingIndex && /^##\s+/.test(line)
		);
		const sectionEnd =
			nextHeading === -1 ? lines.length : nextHeading;

		if (
			lines
				.slice(headingIndex, sectionEnd)
				.some((line) => line.includes(`[[${crossTarget}|`))
		) {
			return;
		}

		const updatedLines = [...lines];
		let insertAt = sectionEnd;

		while (
			insertAt > headingIndex &&
			updatedLines[insertAt - 1].trim() === ""
		) {
			insertAt--;
		}

		updatedLines.splice(insertAt, 0, linkLine, "");
		await this.app.vault.modify(
			file,
			updatedLines.join("\n")
		);
	}

	private mergeMasterSections(
		existingContent: string,
		currentSections: string[]
	): string[] {
		const existingSections =
			this.extractMasterSections(existingContent);
		const currentByKey = new Map<string, string>();

		for (const section of currentSections) {
			const key = this.getMasterSectionKey(section);

			if (key) {
				currentByKey.set(key, section);
			}
		}

		const merged: string[] = [];
		const seenKeys = new Set<string>();

		for (const existingSection of existingSections) {
			const key =
				this.getMasterSectionKey(existingSection);
			const currentSection =
				key ? currentByKey.get(key) : undefined;

			if (key && seenKeys.has(key)) {
				continue;
			}

			if (key && currentSection) {
				merged.push(
					this.mergeMasterSection(
						existingSection,
						currentSection
					)
				);
				seenKeys.add(key);
				continue;
			}

			merged.push(existingSection);

			if (key) {
				seenKeys.add(key);
			}
		}

		for (const currentSection of currentSections) {
			const key =
				this.getMasterSectionKey(currentSection);

			if (!key || !seenKeys.has(key)) {
				merged.push(currentSection);

				if (key) {
					seenKeys.add(key);
				}
			}
		}

		return merged;
	}

	private extractMasterSections(
		content: string
	): string[] {
		const referencesHeading =
			content.indexOf("## References");

		if (referencesHeading === -1) {
			return [];
		}

		const body = content
			.slice(
				referencesHeading +
					"## References".length
			)
			.trim();

		if (!body || body === "_No references found._") {
			return [];
		}

		return body
			.split(/\n{2,}(?=###\s+\[\[)/)
			.filter((section) =>
				/^###\s+\[\[/.test(section)
			);
	}

	private getMasterSectionKey(
		section: string
	): string {
		return (
			section.match(
				/^###\s+\[\[([^|\]]+)/
			)?.[1] ??
			""
		);
	}

	private mergeMasterSection(
		existingSection: string,
		currentSection: string
	): string {
		const currentLines = currentSection.split("\n");
		const mergedLines = [currentLines[0]];
		const seenReferenceLinks = new Set<string>();

		const appendReferenceBlocks = (section: string) => {
			const lines = section.split("\n");

			for (let index = 1; index < lines.length; index++) {
				const referenceMatch =
					lines[index].match(
						/^-\s+\[\[([^|\]]+)/
					);

				if (!referenceMatch) {
					continue;
				}

				const link = referenceMatch[1];

				if (seenReferenceLinks.has(link)) {
					continue;
				}

				seenReferenceLinks.add(link);
				mergedLines.push(lines[index]);

				if (
					index + 1 < lines.length &&
					/^\s+>/.test(lines[index + 1])
				) {
					mergedLines.push(lines[index + 1]);
					index++;
				}
			}
		};

		appendReferenceBlocks(existingSection);
		appendReferenceBlocks(currentSection);

		return mergedLines.join("\n");
	}

	private async ensureReferenceTargets(
		file: TFile,
		concept: string,
		masterPath: string,
		changeLog: ChangeLog
	): Promise<ReferenceTarget[]> {
		const original =
			await this.app.vault.read(file);

		const lines = original.split("\n");
		const escapedConcept =
			this.escapeRegex(concept);
		const conceptRegex =
			new RegExp(escapedConcept, "gi");
		const protectedContent =
			this.getProtectedContent(lines);
		let changed = false;
		const changeEntries: ChangeLogEntry[] = [];

		const references: ReferenceTarget[] = [];
		const seenLinks = new Set<string>();

		for (let index = 0; index < lines.length; index++) {
			const line = lines[index];
			if (protectedContent.protectedLines.has(index)) {
				continue;
			}

			const protectedRanges =
				protectedContent.excludedConceptRangesByLine.get(index) ?? [];

			if (
				!this.hasUnprotectedMatch(
					line,
					conceptRegex,
					protectedRanges
				)
			) {
				continue;
			}

			const headingMatch =
				line.match(/^(#{1,6})\s+(.+?)\s*$/);

			if (headingMatch) {
				const heading =
					headingMatch[2]
						.replace(/\s+#+\s*$/, "")
						.trim();

				const target =
					`${file.path.replace(/\.md$/i, "")}` +
					`#${heading}`;

				if (!seenLinks.has(target)) {
					seenLinks.add(target);

					references.push({
						label: heading,
						link: target,
						excerpt:
							this.makeExcerpt(
								this.getParagraphText(
									lines,
									index
								)
							)
					});
				}

				continue;
			}

			if (
				this.isLikelyTableLine(line)
			) {
				const headingTarget =
					this.findNearestHeadingTarget(
						lines,
						index,
						file
					);

				if (
					headingTarget &&
					!seenLinks.has(
						headingTarget.link
					)
				) {
					seenLinks.add(
						headingTarget.link
					);

					references.push({
						...headingTarget,
						excerpt:
							this.makeExcerpt(
								this.getParagraphText(
									lines,
									index
								)
							)
					});
				}

				continue;
			}

			const existingIdMatch =
				line.match(
					/\s+\^([A-Za-z0-9-]+)\s*$/
				);

			let blockId =
				existingIdMatch?.[1] ?? "";
			let created = false;

			if (!blockId) {
				blockId =
					this.makeStableBlockId(
						file.path,
						line,
						index
					);

				lines[index] =
					`${line.replace(/\s+$/, "")} ^${blockId}`;

				changed = true;
				created = true;
			}

			if (
				created ||
				/^(?:citag-|ci-)/i.test(blockId)
			) {
				const content = `^${blockId}`;
				const wasCreatedByPlugin =
					created ||
					changeLog.entries.some(
						(entry) =>
							entry.type === "identifier" &&
							entry.document === file.path &&
							entry.content === content &&
							entry.created
					);

				changeEntries.push({
					type: "identifier",
					document: file.path,
					content,
					masterPages: [masterPath],
					created: wasCreatedByPlugin
				});
			}

			const target =
				`${file.path.replace(/\.md$/i, "")}` +
				`#^${blockId}`;

			if (!seenLinks.has(target)) {
				seenLinks.add(target);

				references.push({
					label: `Block ${references.length + 1}`,
					link: target,
					excerpt:
						this.makeExcerpt(
							this.getParagraphText(
								lines,
								index
							)
						)
				});
			}
		}

		if (changed || changeEntries.length > 0) {
			await this.modifyDocumentWithChangeLog(
				file,
				original,
				lines.join("\n"),
				changeEntries,
				changeLog
			);
		}

		return references;
	}

	private getParagraphText(
		lines: string[],
		lineIndex: number
	): string {
		let start = lineIndex;
		let end = lineIndex;

		while (
			start > 0 &&
			lines[start - 1].trim() !== "" &&
			!this.isStructuralBoundary(
				lines[start - 1]
			)
		) {
			start--;
		}

		while (
			end < lines.length - 1 &&
			lines[end + 1].trim() !== "" &&
			!this.isStructuralBoundary(
				lines[end + 1]
			)
		) {
			end++;
		}

		return lines
			.slice(start, end + 1)
			.join(" ")
			.replace(/\s+/g, " ")
			.trim();
	}

	private isStructuralBoundary(
		line: string
	): boolean {
		const trimmed = line.trim();

		return (
			/^#{1,6}\s+/.test(trimmed) ||
			/^(```+|~~~+)/.test(trimmed) ||
			this.isLikelyTableLine(line)
		);
	}

	private makeExcerpt(
		text: string,
		maxLength = 160
	): string {
		const cleaned = text
			.replace(
				/\[\[[^|\]]+\|([^\]]+)\]\]/g,
				"$1"
			)
			.replace(
				/\[\[([^\]]+)\]\]/g,
				"$1"
			)
			.replace(
				/\[([^\]]+)\]\([^)]+\)/g,
				"$1"
			)
			.replace(
				/\s+\^[A-Za-z0-9-]+\s*$/g,
				""
			)
			.replace(
				/[*_~`>#-]+/g,
				" "
			)
			.replace(/\s+/g, " ")
			.trim();

		if (cleaned.length <= maxLength) {
			return cleaned;
		}

		return (
			cleaned
				.slice(0, maxLength)
				.trimEnd() +
			"…"
		);
	}

	private findNearestHeadingTarget(
		lines: string[],
		fromIndex: number,
		file: TFile
	): ReferenceTarget | null {
		for (
			let index = fromIndex - 1;
			index >= 0;
			index--
		) {
			const match =
				lines[index].match(
					/^(#{1,6})\s+(.+?)\s*$/
				);

			if (!match) {
				continue;
			}

			const heading =
				match[2]
					.replace(/\s+#+\s*$/, "")
					.trim();

			return {
				label: heading,
				link:
					`${file.path.replace(/\.md$/i, "")}` +
					`#${heading}`
			};
		}

		return null;
	}

	private isLikelyTableLine(
		line: string
	): boolean {
		const trimmed = line.trim();

		return (
			trimmed.startsWith("|") &&
			trimmed.endsWith("|")
		);
	}

	private makeStableBlockId(
		filePath: string,
		line: string,
		lineIndex: number
	): string {
		const source =
			`${filePath}|${line.trim()}|${lineIndex}`;

		let hash = 2166136261;

		for (let index = 0; index < source.length; index++) {
			hash ^= source.charCodeAt(index);
			hash = Math.imul(
				hash,
				16777619
			);
		}

		return (
			"citag-" +
			(hash >>> 0)
				.toString(36)
		);
	}

	private async ensureFolder(
		path: string
	) {
		if (!path) {
			return;
		}

		const parts = path.split("/");
		let current = "";

		for (const part of parts) {
			current = current
				? `${current}/${part}`
				: part;

			if (
				!this.app.vault.getAbstractFileByPath(
					current
				)
			) {
				await this.app.vault.createFolder(
					current
				);
			}
		}
	}

	private normalizeHashtag(
		concept: string
	): string {
		return concept
			.normalize("NFD")
			.replace(/[\u0300-\u036f]/g, "")
			.toLowerCase()
			.replace(/[^a-z0-9]+/g, "-")
			.replace(/^-+|-+$/g, "");
	}

	private sanitizeFileName(
		concept: string
	): string {
		const sanitized = concept
			.replace(/[\\/:*?"<>|]/g, "-")
			.replace(/\s+/g, " ")
			.trim();

		return sanitized || "Untitled concept";
	}

	private escapeRegex(
		value: string
	): string {
		return value.replace(
			/[.*+?^${}()|[\]\\]/g,
			"\\$&"
		);
	}

	private countOccurrences(
		text: string,
		concept: string
	): number {
		const escapedConcept =
			this.escapeRegex(concept);

		const regex = new RegExp(
			escapedConcept,
			"gi"
		);
		const lines = text.split("\n");
		const protectedContent =
			this.getProtectedContent(lines);
		let count = 0;

		for (let index = 0; index < lines.length; index++) {
			if (protectedContent.protectedLines.has(index)) {
				continue;
			}

			const excludedConceptRanges =
				protectedContent.excludedConceptRangesByLine.get(index) ?? [];

			for (const match of lines[index].matchAll(regex)) {
				const start = match.index ?? 0;
				const end = start + match[0].length;

				if (
					!this.isRangeProtected(
						start,
						end,
						excludedConceptRanges
					)
				) {
					count++;
				}
			}
		}

		return count;
	}

	onunload() {
		console.log("Concept Indexer unloaded");
	}
}
