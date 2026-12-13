"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => ConceptIndexerPlugin
});
module.exports = __toCommonJS(main_exports);
var import_obsidian = require("obsidian");
var VIEW_TYPE_CONCEPT_INDEXER = "concept-indexer-view";
var DEFAULT_MASTER_FOLDER_NAME = "Concept Indexer";
var DEFAULT_GLOBAL_INDEX_FILE_NAME = "Concept Index.md";
var TRANSLATIONS = {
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
    mergeIndexes: "Merge indexes",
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
    selectMergeIndexes: "Select master indexes",
    mergePreview: "Preview merged index",
    generateMergedIndex: "Generate merged index",
    mergeName: "Merged index name",
    mergeFolder: "Destination folder",
    mergeNamePlaceholder: "Merged References",
    mergeFolderPlaceholder: "Concept Indexer",
    mergeAtLeastTwo: "Select at least two master indexes.",
    mergeCreated: "Merged master index created",
    mergeNoReferences: "No references found in the selected indexes.",
    expandAll: "Expand all",
    collapseAll: "Collapse all",
    expandScope: "Expand scope",
    collapseScope: "Collapse scope",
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
    useSelection: "Usar selecci\xF3n",
    useShort: "Usar",
    scope: "\xC1mbito",
    allVault: "Todo el vault",
    allVaultDesc: "Incluye todos los archivos Markdown del vault.",
    processing: "Procesamiento",
    together: "Conjunto",
    togetherDesc: "Trata las carpetas seleccionadas como un \xFAnico corpus.",
    separate: "Separado",
    separateDesc: "Analiza cada carpeta seleccionada como un corpus independiente.",
    options: "Opciones de procesamiento",
    createLinks: "Crear wikilinks",
    createMaster: "Crear/actualizar p\xE1gina maestra",
    createIndex: "Crear/actualizar \xEDndice global de conceptos",
    addHashtag: "A\xF1adir hashtag",
    updateMode: "Modo de actualizaci\xF3n de maestras",
    expandMode: "Ampliar",
    synchronizeMode: "Sincronizar",
    process: "Procesar concepto",
    indexMode: "Indexar",
    enterConcept: "Introduce un concepto.",
    selectFolder: "Selecciona al menos una carpeta.",
    noSelection: "Selecciona primero texto en una nota abierta.",
    ready: "Selecciona un \xE1mbito y busca un concepto.",
    noMatches: "No se encontraron coincidencias.",
    notes: "Notas",
    occurrences: "Apariciones",
    entireVaultGroup: "Todo el vault",
    openCommand: "Abrir Indexador de conceptos",
    openMaster: "Abrir p\xE1gina maestra",
    openIndex: "Abrir \xEDndice global",
    crossReferences: "Referencias cruzadas",
    mergeIndexes: "Fusionar \xEDndices",
    maintenance: "Mantenimiento",
    analyzeChanges: "Analizar cambios",
    changeAnalysis: "An\xE1lisis de cambios",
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
    selectMasterForCleanup: "Seleccionar p\xE1gina maestra",
    cleanupPreview: "Vista previa de limpieza",
    remove: "Eliminar",
    keepShared: "Conservar compartido",
    keepProtected: "Conservar protegido",
    conflict: "Conflicto",
    cleanupConflicts: "Conflictos",
    crossReferencesTitle: "Referencias cruzadas",
    selectMergeIndexes: "Seleccionar \xEDndices maestros",
    mergePreview: "Previsualizar \xEDndice fusionado",
    generateMergedIndex: "Generar \xEDndice fusionado",
    mergeName: "Nombre del \xEDndice fusionado",
    mergeFolder: "Carpeta de destino",
    mergeNamePlaceholder: "Referencias fusionadas",
    mergeFolderPlaceholder: "Indexador de conceptos",
    mergeAtLeastTwo: "Selecciona al menos dos \xEDndices maestros.",
    mergeCreated: "\xCDndice maestro fusionado creado",
    mergeNoReferences: "No se encontraron referencias en los \xEDndices seleccionados.",
    expandAll: "Ampliar todo",
    collapseAll: "Plegar todo",
    expandScope: "Ampliar \xE1mbito",
    collapseScope: "Plegar \xE1mbito",
    selectCrossReferences: "Seleccionar p\xE1ginas maestras",
    selectAtLeastTwo: "Selecciona al menos dos conceptos.",
    generateCrossReferences: "Generar \xEDndice de referencias cruzadas",
    documentsRelated: "Documentos relacionados",
    blocksRelated: "Bloques relacionados",
    crossReferencesCreated: "\xCDndice de referencias cruzadas actualizado",
    noMasterPages: "No se encontraron p\xE1ginas maestras.",
    crossReferenceScopeMismatch: "Selecciona p\xE1ginas maestras del mismo \xE1mbito.",
    searchCrossReferences: "Buscar coincidencias",
    crossReferenceSearchFailed: "No se pudieron buscar las referencias cruzadas.",
    noCrossReferenceMatches: "No se encontraron coincidencias.",
    searchFirst: "Busca el concepto antes de procesarlo.",
    nothingEnabled: "Activa al menos una opci\xF3n de procesamiento.",
    cancel: "Cancelar",
    confirm: "Procesar",
    confirmProcessing: "Confirmar procesamiento",
    masterPageName: "Nombre de la p\xE1gina maestra",
    masterPageNameDesc: "Nombre usado para crear o actualizar la p\xE1gina maestra.",
    masterPageNameRequired: "Indica un nombre para la p\xE1gina maestra.",
    filesFound: "Archivos encontrados",
    occurrencesFound: "Apariciones encontradas",
    largeMatchWarning: "Hay m\xE1s de 1.000 coincidencias. El procesamiento puede tardar.",
    processingFile: "Procesando archivo",
    processingComplete: "Procesamiento completado",
    filesModified: "Archivos modificados",
    wikilinksCreated: "Wikilinks creados",
    hashtagsAdded: "Hashtags a\xF1adidos",
    masterPagesCreated: "P\xE1ginas maestras creadas",
    masterPagesUpdated: "P\xE1ginas maestras actualizadas",
    globalIndexesCreated: "\xCDndices globales creados",
    globalIndexesUpdated: "\xCDndices globales actualizados",
    processingFailed: "El procesamiento ha fallado. Revisa la consola de desarrollador.",
    starting: "Iniciando...",
    processingFiles: "Procesando archivos...",
    updatingMasters: "Actualizando p\xE1ginas maestras...",
    updatingIndex: "Actualizando \xEDndice global...",
    searching: "Buscando...",
    searchingEntireVault: "Buscando en todo el vault...",
    searchingSelectedScope: "Buscando en el \xE1mbito seleccionado...",
    searchingConcept: "Buscando concepto...",
    searchingFolder: "Buscando: {folder}",
    processingConcept: "Procesando concepto...",
    processingButton: "Procesando...",
    exampleConcept: "Ejemplo: Corrosion Labs",
    collapseExpandScope: "Plegar / desplegar \xE1mbito",
    linksShort: "Enlaces",
    masterShort: "Maestra",
    hashtagShort: "Hashtag",
    multipleMasters: "Existen varias p\xE1ginas maestras separadas. \xC1brelas desde los grupos de resultados o cambia a Conjunto.",
    masterMissing: "La p\xE1gina maestra todav\xEDa no existe.",
    multipleIndexes: "Existen varios \xEDndices separados. Abre el Concept Index.md deseado desde su carpeta.",
    indexMissing: "El \xEDndice global todav\xEDa no existe.",
    settingsTitle: "Indexador de conceptos",
    language: "Idioma",
    languageDesc: "Idioma de la interfaz del panel y de los ajustes del plugin.",
    masterFolder: "Carpeta de p\xE1ginas maestras",
    masterFolderDesc: "Ubicaci\xF3n donde se guardan todas las p\xE1ginas maestras y los \xEDndices, independientemente del \xE1mbito de b\xFAsqueda.",
    indexFilename: "Nombre del \xEDndice global",
    indexFilenameDesc: "Nombre de archivo usado para el \xEDndice de conceptos.",
    ignoredFolders: "Carpetas ignoradas",
    ignoredFoldersDesc: "Una carpeta relativa al vault por l\xEDnea. Sus subcarpetas se ignoran autom\xE1ticamente.",
    blacklistedConcepts: "Conceptos excluidos",
    blacklistedConceptsDesc: "Un concepto excluido por l\xEDnea. La comparaci\xF3n no distingue may\xFAsculas y min\xFAsculas.",
    documentation: "Documentaci\xF3n",
    openManual: "Abrir manual"
  },
  fr: {
    title: "Indexeur de concepts",
    concept: "Concept",
    search: "Rechercher",
    useSelection: "Utiliser la s\xE9lection",
    useShort: "Utiliser",
    scope: "Port\xE9e",
    allVault: "Tout le vault",
    allVaultDesc: "Inclut tous les fichiers Markdown du vault.",
    processing: "Traitement",
    together: "Ensemble",
    togetherDesc: "Traite les dossiers s\xE9lectionn\xE9s comme un seul corpus.",
    separate: "S\xE9par\xE9",
    separateDesc: "Analyse chaque dossier s\xE9lectionn\xE9 comme un corpus ind\xE9pendant.",
    options: "Options de traitement",
    createLinks: "Cr\xE9er les wikilinks",
    createMaster: "Cr\xE9er/mettre \xE0 jour la page ma\xEEtresse",
    createIndex: "Cr\xE9er/mettre \xE0 jour l\u2019index global des concepts",
    addHashtag: "Ajouter un hashtag",
    updateMode: "Mode de mise \xE0 jour des pages ma\xEEtresses",
    expandMode: "\xC9tendre",
    synchronizeMode: "Synchroniser",
    process: "Traiter le concept",
    indexMode: "Indexer",
    enterConcept: "Saisissez un concept.",
    selectFolder: "S\xE9lectionnez au moins un dossier.",
    noSelection: "S\xE9lectionnez d\u2019abord du texte dans une note ouverte.",
    ready: "S\xE9lectionnez une port\xE9e et recherchez un concept.",
    noMatches: "Aucune correspondance trouv\xE9e.",
    notes: "Notes",
    occurrences: "Occurrences",
    entireVaultGroup: "Tout le vault",
    openCommand: "Ouvrir Indexeur de concepts",
    openMaster: "Ouvrir la page ma\xEEtresse",
    openIndex: "Ouvrir l\u2019index global",
    crossReferences: "R\xE9f\xE9rences crois\xE9es",
    mergeIndexes: "Fusionner les index",
    maintenance: "Maintenance",
    analyzeChanges: "Analyser les changements",
    changeAnalysis: "Analyse des changements",
    existing: "Existante",
    deleted: "Supprim\xE9e",
    identifiers: "Identifiants",
    hashtags: "Hashtags",
    wikilinks: "Wikilinks",
    sharedReferences: "R\xE9f\xE9rences partag\xE9es",
    protectedElements: "\xC9l\xE9ments prot\xE9g\xE9s",
    pluginCreatedElements: "\xC9l\xE9ments cr\xE9\xE9s par le plugin",
    noChanges: "Aucun changement enregistr\xE9.",
    analysisFailed: "Impossible d\u2019analyser les changements.",
    previewCleanup: "Pr\xE9visualiser le nettoyage",
    executeCleanup: "Ex\xE9cuter le nettoyage",
    confirmCleanup: "Confirmer le nettoyage",
    cleanupCompleted: "Nettoyage termin\xE9",
    cleanupPartial: "Nettoyage termin\xE9 avec des conflits",
    cleanupNoRemovable: "Aucun \xE9l\xE9ment supprimable trouv\xE9",
    selectMasterForCleanup: "S\xE9lectionner une page ma\xEEtresse",
    cleanupPreview: "Aper\xE7u du nettoyage",
    remove: "Supprimer",
    keepShared: "Conserver partag\xE9",
    keepProtected: "Conserver prot\xE9g\xE9",
    conflict: "Conflit",
    cleanupConflicts: "Conflits",
    crossReferencesTitle: "R\xE9f\xE9rences crois\xE9es",
    selectMergeIndexes: "S\xE9lectionner les index ma\xEEtres",
    mergePreview: "Pr\xE9visualiser l\u2019index fusionn\xE9",
    generateMergedIndex: "G\xE9n\xE9rer l\u2019index fusionn\xE9",
    mergeName: "Nom de l\u2019index fusionn\xE9",
    mergeFolder: "Dossier de destination",
    mergeNamePlaceholder: "R\xE9f\xE9rences fusionn\xE9es",
    mergeFolderPlaceholder: "Indexeur de concepts",
    mergeAtLeastTwo: "S\xE9lectionnez au moins deux index ma\xEEtres.",
    mergeCreated: "Index ma\xEEtre fusionn\xE9 cr\xE9\xE9",
    mergeNoReferences: "Aucune r\xE9f\xE9rence trouv\xE9e dans les index s\xE9lectionn\xE9s.",
    expandAll: "Tout d\xE9velopper",
    collapseAll: "Tout r\xE9duire",
    expandScope: "D\xE9velopper la port\xE9e",
    collapseScope: "R\xE9duire la port\xE9e",
    selectCrossReferences: "S\xE9lectionner les pages ma\xEEtresses",
    selectAtLeastTwo: "S\xE9lectionnez au moins deux concepts.",
    generateCrossReferences: "G\xE9n\xE9rer l\u2019index des r\xE9f\xE9rences crois\xE9es",
    documentsRelated: "Documents associ\xE9s",
    blocksRelated: "Blocs associ\xE9s",
    crossReferencesCreated: "Index des r\xE9f\xE9rences crois\xE9es mis \xE0 jour",
    noMasterPages: "Aucune page ma\xEEtresse trouv\xE9e.",
    crossReferenceScopeMismatch: "S\xE9lectionnez des pages ma\xEEtresses de la m\xEAme port\xE9e.",
    searchCrossReferences: "Rechercher les correspondances",
    crossReferenceSearchFailed: "Impossible de rechercher les r\xE9f\xE9rences crois\xE9es.",
    noCrossReferenceMatches: "Aucune correspondance trouv\xE9e.",
    searchFirst: "Recherchez le concept avant de le traiter.",
    nothingEnabled: "Activez au moins une option de traitement.",
    cancel: "Annuler",
    confirm: "Traiter",
    confirmProcessing: "Confirmer le traitement",
    masterPageName: "Nom de la page ma\xEEtresse",
    masterPageNameDesc: "Nom utilis\xE9 pour cr\xE9er ou mettre \xE0 jour la page ma\xEEtresse.",
    masterPageNameRequired: "Saisissez un nom pour la page ma\xEEtresse.",
    filesFound: "Fichiers trouv\xE9s",
    occurrencesFound: "Occurrences trouv\xE9es",
    largeMatchWarning: "Plus de 1 000 correspondances ont \xE9t\xE9 trouv\xE9es. Le traitement peut prendre un certain temps.",
    processingFile: "Fichier en cours de traitement",
    processingComplete: "Traitement termin\xE9",
    filesModified: "Fichiers modifi\xE9s",
    wikilinksCreated: "Wikilinks cr\xE9\xE9s",
    hashtagsAdded: "Hashtags ajout\xE9s",
    masterPagesCreated: "Pages ma\xEEtresses cr\xE9\xE9es",
    masterPagesUpdated: "Pages ma\xEEtresses mises \xE0 jour",
    globalIndexesCreated: "Index globaux cr\xE9\xE9s",
    globalIndexesUpdated: "Index globaux mis \xE0 jour",
    processingFailed: "Le traitement a \xE9chou\xE9. Consultez la console d\xE9veloppeur.",
    starting: "D\xE9marrage...",
    processingFiles: "Traitement des fichiers...",
    updatingMasters: "Mise \xE0 jour des pages ma\xEEtresses...",
    updatingIndex: "Mise \xE0 jour de l\u2019index global...",
    searching: "Recherche...",
    searchingEntireVault: "Recherche dans tout le vault...",
    searchingSelectedScope: "Recherche dans la port\xE9e s\xE9lectionn\xE9e...",
    searchingConcept: "Recherche du concept...",
    searchingFolder: "Recherche : {folder}",
    processingConcept: "Traitement du concept...",
    processingButton: "Traitement...",
    exampleConcept: "Exemple : Corrosion Labs",
    collapseExpandScope: "R\xE9duire / d\xE9velopper la port\xE9e",
    linksShort: "Liens",
    masterShort: "Ma\xEEtresse",
    hashtagShort: "Hashtag",
    multipleMasters: "Plusieurs pages ma\xEEtresses s\xE9par\xE9es existent. Ouvrez-les depuis les groupes de r\xE9sultats ou passez en mode Ensemble.",
    masterMissing: "La page ma\xEEtresse n\u2019existe pas encore.",
    multipleIndexes: "Plusieurs index s\xE9par\xE9s existent. Ouvrez le Concept Index.md souhait\xE9 depuis son dossier.",
    indexMissing: "L\u2019index global n\u2019existe pas encore.",
    settingsTitle: "Indexeur de concepts",
    language: "Langue",
    languageDesc: "Langue de l\u2019interface du panneau et des r\xE9glages du plugin.",
    masterFolder: "Dossier des pages ma\xEEtresses",
    masterFolderDesc: "Emplacement o\xF9 sont stock\xE9s tous les index et toutes les pages ma\xEEtresses, quelle que soit la port\xE9e de recherche.",
    indexFilename: "Nom du fichier d\u2019index global",
    indexFilenameDesc: "Nom de fichier utilis\xE9 pour l\u2019index des concepts.",
    ignoredFolders: "Dossiers ignor\xE9s",
    ignoredFoldersDesc: "Un dossier relatif au vault par ligne. Les sous-dossiers sont ignor\xE9s automatiquement.",
    blacklistedConcepts: "Concepts exclus",
    blacklistedConceptsDesc: "Un concept exclu par ligne. La comparaison ne tient pas compte de la casse.",
    documentation: "Documentation",
    openManual: "Ouvrir le manuel"
  },
  "pt-BR": {
    title: "Indexador de Conceitos",
    concept: "Conceito",
    search: "Buscar",
    useSelection: "Usar sele\xE7\xE3o",
    useShort: "Usar",
    scope: "Escopo",
    allVault: "Vault inteiro",
    allVaultDesc: "Inclui todos os arquivos Markdown do vault.",
    processing: "Processamento",
    together: "Conjunto",
    togetherDesc: "Trata as pastas selecionadas como um \xFAnico corpus.",
    separate: "Separado",
    separateDesc: "Analisa cada pasta selecionada como um corpus independente.",
    options: "Op\xE7\xF5es de processamento",
    createLinks: "Criar wikilinks",
    createMaster: "Criar/atualizar p\xE1gina mestra",
    createIndex: "Criar/atualizar \xEDndice global de conceitos",
    addHashtag: "Adicionar hashtag",
    updateMode: "Modo de atualiza\xE7\xE3o das p\xE1ginas mestras",
    expandMode: "Ampliar",
    synchronizeMode: "Sincronizar",
    process: "Processar conceito",
    indexMode: "Indexar",
    enterConcept: "Digite um conceito.",
    selectFolder: "Selecione pelo menos uma pasta.",
    noSelection: "Selecione primeiro um texto em uma nota aberta.",
    ready: "Selecione um escopo e pesquise um conceito.",
    noMatches: "Nenhuma ocorr\xEAncia encontrada.",
    notes: "Notas",
    occurrences: "Ocorr\xEAncias",
    entireVaultGroup: "Vault inteiro",
    openCommand: "Abrir Indexador de Conceitos",
    openMaster: "Abrir p\xE1gina mestra",
    openIndex: "Abrir \xEDndice global",
    crossReferences: "Refer\xEAncias cruzadas",
    mergeIndexes: "Mesclar \xEDndices",
    maintenance: "Manuten\xE7\xE3o",
    analyzeChanges: "Analisar altera\xE7\xF5es",
    changeAnalysis: "An\xE1lise de altera\xE7\xF5es",
    existing: "Existente",
    deleted: "Eliminada",
    identifiers: "Identificadores",
    hashtags: "Hashtags",
    wikilinks: "Wikilinks",
    sharedReferences: "Refer\xEAncias compartilhadas",
    protectedElements: "Elementos protegidos",
    pluginCreatedElements: "Elementos criados pelo plugin",
    noChanges: "N\xE3o foram encontradas altera\xE7\xF5es registradas.",
    analysisFailed: "N\xE3o foi poss\xEDvel analisar as altera\xE7\xF5es.",
    previewCleanup: "Pr\xE9-visualizar limpeza",
    executeCleanup: "Executar limpeza",
    confirmCleanup: "Confirmar limpeza",
    cleanupCompleted: "Limpeza conclu\xEDda",
    cleanupPartial: "Limpeza conclu\xEDda com conflitos",
    cleanupNoRemovable: "Nenhum elemento remov\xEDvel encontrado",
    selectMasterForCleanup: "Selecionar p\xE1gina mestra",
    cleanupPreview: "Pr\xE9-visualiza\xE7\xE3o da limpeza",
    remove: "Remover",
    keepShared: "Manter compartilhado",
    keepProtected: "Manter protegido",
    conflict: "Conflito",
    cleanupConflicts: "Conflitos",
    crossReferencesTitle: "Refer\xEAncias cruzadas",
    selectMergeIndexes: "Selecionar \xEDndices mestres",
    mergePreview: "Pr\xE9-visualizar \xEDndice mesclado",
    generateMergedIndex: "Gerar \xEDndice mesclado",
    mergeName: "Nome do \xEDndice mesclado",
    mergeFolder: "Pasta de destino",
    mergeNamePlaceholder: "Refer\xEAncias mescladas",
    mergeFolderPlaceholder: "Indexador de conceitos",
    mergeAtLeastTwo: "Selecione pelo menos dois \xEDndices mestres.",
    mergeCreated: "\xCDndice mestre mesclado criado",
    mergeNoReferences: "Nenhuma refer\xEAncia encontrada nos \xEDndices selecionados.",
    expandAll: "Expandir tudo",
    collapseAll: "Recolher tudo",
    expandScope: "Expandir escopo",
    collapseScope: "Recolher escopo",
    selectCrossReferences: "Selecionar p\xE1ginas mestras",
    selectAtLeastTwo: "Selecione pelo menos dois conceitos.",
    generateCrossReferences: "Gerar \xEDndice de refer\xEAncias cruzadas",
    documentsRelated: "Documentos relacionados",
    blocksRelated: "Blocos relacionados",
    crossReferencesCreated: "\xCDndice de refer\xEAncias cruzadas atualizado",
    noMasterPages: "Nenhuma p\xE1gina mestra encontrada.",
    crossReferenceScopeMismatch: "Selecione p\xE1ginas mestras do mesmo escopo.",
    searchCrossReferences: "Buscar ocorr\xEAncias",
    crossReferenceSearchFailed: "N\xE3o foi poss\xEDvel buscar as refer\xEAncias cruzadas.",
    noCrossReferenceMatches: "Nenhuma ocorr\xEAncia encontrada.",
    searchFirst: "Pesquise o conceito antes de process\xE1-lo.",
    nothingEnabled: "Ative pelo menos uma op\xE7\xE3o de processamento.",
    cancel: "Cancelar",
    confirm: "Processar",
    confirmProcessing: "Confirmar processamento",
    masterPageName: "Nome da p\xE1gina mestra",
    masterPageNameDesc: "Nome usado para criar ou atualizar a p\xE1gina mestra.",
    masterPageNameRequired: "Insira um nome para a p\xE1gina mestra.",
    filesFound: "Arquivos encontrados",
    occurrencesFound: "Ocorr\xEAncias encontradas",
    largeMatchWarning: "H\xE1 mais de 1.000 ocorr\xEAncias. O processamento pode demorar.",
    processingFile: "Processando arquivo",
    processingComplete: "Processamento conclu\xEDdo",
    filesModified: "Arquivos modificados",
    wikilinksCreated: "Wikilinks criados",
    hashtagsAdded: "Hashtags adicionadas",
    masterPagesCreated: "P\xE1ginas mestras criadas",
    masterPagesUpdated: "P\xE1ginas mestras atualizadas",
    globalIndexesCreated: "\xCDndices globais criados",
    globalIndexesUpdated: "\xCDndices globais atualizados",
    processingFailed: "O processamento falhou. Verifique o console do desenvolvedor.",
    starting: "Iniciando...",
    processingFiles: "Processando arquivos...",
    updatingMasters: "Atualizando p\xE1ginas mestras...",
    updatingIndex: "Atualizando \xEDndice global...",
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
    multipleMasters: "Existem v\xE1rias p\xE1ginas mestras separadas. Abra-as pelos grupos de resultados ou altere para Conjunto.",
    masterMissing: "A p\xE1gina mestra ainda n\xE3o existe.",
    multipleIndexes: "Existem v\xE1rios \xEDndices separados. Abra o Concept Index.md desejado na pasta correspondente.",
    indexMissing: "O \xEDndice global de conceitos ainda n\xE3o existe.",
    settingsTitle: "Indexador de Conceitos",
    language: "Idioma",
    languageDesc: "Idioma da interface do painel e das configura\xE7\xF5es do plugin.",
    masterFolder: "Pasta das p\xE1ginas mestras",
    masterFolderDesc: "Local onde todas as p\xE1ginas mestras e todos os \xEDndices s\xE3o armazenados, independentemente do escopo da pesquisa.",
    indexFilename: "Nome do arquivo do \xEDndice global",
    indexFilenameDesc: "Nome do arquivo usado para o \xEDndice de conceitos.",
    ignoredFolders: "Pastas ignoradas",
    ignoredFoldersDesc: "Uma pasta relativa ao vault por linha. As subpastas tamb\xE9m s\xE3o ignoradas automaticamente.",
    blacklistedConcepts: "Conceitos exclu\xEDdos",
    blacklistedConceptsDesc: "Um conceito exclu\xEDdo por linha. A compara\xE7\xE3o n\xE3o diferencia mai\xFAsculas e min\xFAsculas.",
    documentation: "Documenta\xE7\xE3o",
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
    togetherDesc: "Die ausgew\xE4hlten Ordner als einen gemeinsamen Korpus behandeln.",
    separate: "Getrennt",
    separateDesc: "Jeden ausgew\xE4hlten Ordner als eigenen Korpus analysieren.",
    options: "Verarbeitungsoptionen",
    createLinks: "Wikilinks erstellen",
    createMaster: "Masterseite erstellen/aktualisieren",
    createIndex: "Globalen Konzeptindex erstellen/aktualisieren",
    addHashtag: "Hashtag hinzuf\xFCgen",
    updateMode: "Aktualisierungsmodus der Masterseiten",
    expandMode: "Erweitern",
    synchronizeMode: "Synchronisieren",
    process: "Konzept verarbeiten",
    indexMode: "Indexieren",
    enterConcept: "Geben Sie ein Konzept ein.",
    selectFolder: "W\xE4hlen Sie mindestens einen Ordner aus.",
    noSelection: "W\xE4hlen Sie zuerst Text in einer ge\xF6ffneten Notiz aus.",
    ready: "W\xE4hlen Sie einen Bereich und suchen Sie nach einem Konzept.",
    noMatches: "Keine Treffer gefunden.",
    notes: "Notizen",
    occurrences: "Vorkommen",
    entireVaultGroup: "Gesamter Vault",
    openCommand: "Konzept-Indexer \xF6ffnen",
    openMaster: "Masterseite \xF6ffnen",
    openIndex: "Globalen Index \xF6ffnen",
    crossReferences: "Querverweise",
    mergeIndexes: "Indizes zusammenf\xFChren",
    maintenance: "Wartung",
    analyzeChanges: "\xC4nderungen analysieren",
    changeAnalysis: "\xC4nderungsanalyse",
    existing: "Vorhanden",
    deleted: "Gel\xF6scht",
    identifiers: "Bezeichner",
    hashtags: "Hashtags",
    wikilinks: "Wikilinks",
    sharedReferences: "Gemeinsame Referenzen",
    protectedElements: "Gesch\xFCtzte Elemente",
    pluginCreatedElements: "Vom Plugin erstellte Elemente",
    noChanges: "Keine registrierten \xC4nderungen gefunden.",
    analysisFailed: "\xC4nderungen konnten nicht analysiert werden.",
    previewCleanup: "Bereinigung anzeigen",
    executeCleanup: "Bereinigung ausf\xFChren",
    confirmCleanup: "Bereinigung best\xE4tigen",
    cleanupCompleted: "Bereinigung abgeschlossen",
    cleanupPartial: "Bereinigung mit Konflikten abgeschlossen",
    cleanupNoRemovable: "Keine entfernbaren Elemente gefunden",
    selectMasterForCleanup: "Masterseite ausw\xE4hlen",
    cleanupPreview: "Bereinigungsvorschau",
    remove: "Entfernen",
    keepShared: "Gemeinsam behalten",
    keepProtected: "Gesch\xFCtzt behalten",
    conflict: "Konflikt",
    cleanupConflicts: "Konflikte",
    crossReferencesTitle: "Querverweise",
    selectMergeIndexes: "Masterindizes ausw\xE4hlen",
    mergePreview: "Zusammengef\xFChrten Index anzeigen",
    generateMergedIndex: "Zusammengef\xFChrten Index erstellen",
    mergeName: "Name des zusammengef\xFChrten Index",
    mergeFolder: "Zielordner",
    mergeNamePlaceholder: "Zusammengef\xFChrte Referenzen",
    mergeFolderPlaceholder: "Konzept-Indexer",
    mergeAtLeastTwo: "W\xE4hlen Sie mindestens zwei Masterindizes aus.",
    mergeCreated: "Zusammengef\xFChrter Masterindex erstellt",
    mergeNoReferences: "Keine Referenzen in den ausgew\xE4hlten Indizes gefunden.",
    expandAll: "Alle ausklappen",
    collapseAll: "Alle einklappen",
    expandScope: "Bereich ausklappen",
    collapseScope: "Bereich einklappen",
    selectCrossReferences: "Masterseiten ausw\xE4hlen",
    selectAtLeastTwo: "W\xE4hlen Sie mindestens zwei Konzepte aus.",
    generateCrossReferences: "Querverweisindex erzeugen",
    documentsRelated: "Verwandte Dokumente",
    blocksRelated: "Verwandte Bl\xF6cke",
    crossReferencesCreated: "Querverweisindex aktualisiert",
    noMasterPages: "Keine Masterseiten gefunden.",
    crossReferenceScopeMismatch: "W\xE4hlen Sie Masterseiten aus demselben Bereich.",
    searchCrossReferences: "\xDCbereinstimmungen suchen",
    crossReferenceSearchFailed: "Querverweise konnten nicht gesucht werden.",
    noCrossReferenceMatches: "Keine \xDCbereinstimmungen gefunden.",
    searchFirst: "Suchen Sie zuerst nach dem Konzept, bevor Sie es verarbeiten.",
    nothingEnabled: "Aktivieren Sie mindestens eine Verarbeitungsoption.",
    cancel: "Abbrechen",
    confirm: "Verarbeiten",
    confirmProcessing: "Verarbeitung best\xE4tigen",
    masterPageName: "Name der Masterseite",
    masterPageNameDesc: "Name zum Erstellen oder Aktualisieren der Masterseite.",
    masterPageNameRequired: "Geben Sie einen Namen f\xFCr die Masterseite ein.",
    filesFound: "Gefundene Dateien",
    occurrencesFound: "Gefundene Vorkommen",
    largeMatchWarning: "Es gibt mehr als 1.000 Treffer. Die Verarbeitung kann einige Zeit dauern.",
    processingFile: "Datei wird verarbeitet",
    processingComplete: "Verarbeitung abgeschlossen",
    filesModified: "Ge\xE4nderte Dateien",
    wikilinksCreated: "Erstellte Wikilinks",
    hashtagsAdded: "Hinzugef\xFCgte Hashtags",
    masterPagesCreated: "Erstellte Masterseiten",
    masterPagesUpdated: "Aktualisierte Masterseiten",
    globalIndexesCreated: "Erstellte globale Indizes",
    globalIndexesUpdated: "Aktualisierte globale Indizes",
    processingFailed: "Verarbeitung fehlgeschlagen. Pr\xFCfen Sie die Entwicklerkonsole.",
    starting: "Startet...",
    processingFiles: "Dateien werden verarbeitet...",
    updatingMasters: "Masterseiten werden aktualisiert...",
    updatingIndex: "Globaler Index wird aktualisiert...",
    searching: "Suche...",
    searchingEntireVault: "Gesamter Vault wird durchsucht...",
    searchingSelectedScope: "Ausgew\xE4hlter Bereich wird durchsucht...",
    searchingConcept: "Konzept wird gesucht...",
    searchingFolder: "Suche: {folder}",
    processingConcept: "Konzept wird verarbeitet...",
    processingButton: "Verarbeitung...",
    exampleConcept: "Beispiel: Corrosion Labs",
    collapseExpandScope: "Bereich ein-/ausklappen",
    linksShort: "Links",
    masterShort: "Master",
    hashtagShort: "Hashtag",
    multipleMasters: "Es existieren mehrere getrennte Masterseiten. \xD6ffnen Sie sie \xFCber die Ergebnisgruppen oder wechseln Sie zu \u201EZusammen\u201C.",
    masterMissing: "Die Masterseite existiert noch nicht.",
    multipleIndexes: "Es existieren mehrere getrennte Indizes. \xD6ffnen Sie die gew\xFCnschte Concept Index.md im entsprechenden Ordner.",
    indexMissing: "Der globale Konzeptindex existiert noch nicht.",
    settingsTitle: "Konzept-Indexer",
    language: "Sprache",
    languageDesc: "Sprache der Benutzeroberfl\xE4che und der Plugin-Einstellungen.",
    masterFolder: "Ordner f\xFCr Masterseiten",
    masterFolderDesc: "Speicherort f\xFCr alle Masterseiten und Indizes, unabh\xE4ngig vom Suchbereich.",
    indexFilename: "Dateiname des globalen Index",
    indexFilenameDesc: "Dateiname f\xFCr den Konzeptindex.",
    ignoredFolders: "Ignorierte Ordner",
    ignoredFoldersDesc: "Ein Vault-relativer Ordner pro Zeile. Unterordner werden automatisch ebenfalls ignoriert.",
    blacklistedConcepts: "Ausgeschlossene Konzepte",
    blacklistedConceptsDesc: "Ein ausgeschlossenes Konzept pro Zeile. Gro\xDF- und Kleinschreibung wird ignoriert.",
    documentation: "Dokumentation",
    openManual: "Handbuch \xF6ffnen"
  },
  pl: {
    title: "Indeksator poj\u0119\u0107",
    concept: "Poj\u0119cie",
    search: "Szukaj",
    useSelection: "U\u017Cyj zaznaczenia",
    useShort: "U\u017Cyj",
    scope: "Zakres",
    allVault: "Ca\u0142y vault",
    allVaultDesc: "Uwzgl\u0119dnia wszystkie pliki Markdown w vault.",
    processing: "Przetwarzanie",
    together: "Razem",
    togetherDesc: "Traktuje wybrane foldery jako jeden wsp\xF3lny korpus.",
    separate: "Osobno",
    separateDesc: "Analizuje ka\u017Cdy wybrany folder jako niezale\u017Cny korpus.",
    options: "Opcje przetwarzania",
    createLinks: "Tw\xF3rz wikilinki",
    createMaster: "Utw\xF3rz/aktualizuj stron\u0119 g\u0142\xF3wn\u0105",
    createIndex: "Utw\xF3rz/aktualizuj globalny indeks poj\u0119\u0107",
    addHashtag: "Dodaj hashtag",
    updateMode: "Tryb aktualizacji stron g\u0142\xF3wnych",
    expandMode: "Rozszerz",
    synchronizeMode: "Synchronizuj",
    process: "Przetw\xF3rz poj\u0119cie",
    indexMode: "Indeksuj",
    enterConcept: "Wprowad\u017A poj\u0119cie.",
    selectFolder: "Wybierz co najmniej jeden folder.",
    noSelection: "Najpierw zaznacz tekst w otwartej notatce.",
    ready: "Wybierz zakres i wyszukaj poj\u0119cie.",
    noMatches: "Nie znaleziono dopasowa\u0144.",
    notes: "Notatki",
    occurrences: "Wyst\u0105pienia",
    entireVaultGroup: "Ca\u0142y vault",
    openCommand: "Otw\xF3rz Indeksator poj\u0119\u0107",
    openMaster: "Otw\xF3rz stron\u0119 g\u0142\xF3wn\u0105",
    openIndex: "Otw\xF3rz globalny indeks",
    crossReferences: "Odno\u015Bniki krzy\u017Cowe",
    mergeIndexes: "Scal indeksy",
    maintenance: "Konserwacja",
    analyzeChanges: "Analizuj zmiany",
    changeAnalysis: "Analiza zmian",
    existing: "Istniej\u0105ca",
    deleted: "Usuni\u0119ta",
    identifiers: "Identyfikatory",
    hashtags: "Hashtagi",
    wikilinks: "Wikilinki",
    sharedReferences: "Wsp\xF3\u0142dzielone odwo\u0142ania",
    protectedElements: "Chronione elementy",
    pluginCreatedElements: "Elementy utworzone przez wtyczk\u0119",
    noChanges: "Nie znaleziono zarejestrowanych zmian.",
    analysisFailed: "Nie mo\u017Cna przeanalizowa\u0107 zmian.",
    previewCleanup: "Podgl\u0105d czyszczenia",
    executeCleanup: "Wykonaj czyszczenie",
    confirmCleanup: "Potwierd\u017A czyszczenie",
    cleanupCompleted: "Czyszczenie zako\u0144czone",
    cleanupPartial: "Czyszczenie zako\u0144czone z konfliktami",
    cleanupNoRemovable: "Nie znaleziono element\xF3w do usuni\u0119cia",
    selectMasterForCleanup: "Wybierz stron\u0119 g\u0142\xF3wn\u0105",
    cleanupPreview: "Podgl\u0105d czyszczenia",
    remove: "Usu\u0144",
    keepShared: "Zachowaj wsp\xF3\u0142dzielone",
    keepProtected: "Zachowaj chronione",
    conflict: "Konflikt",
    cleanupConflicts: "Konflikty",
    crossReferencesTitle: "Odno\u015Bniki krzy\u017Cowe",
    selectMergeIndexes: "Wybierz indeksy g\u0142\xF3wne",
    mergePreview: "Podgl\u0105d scalonego indeksu",
    generateMergedIndex: "Utw\xF3rz scalony indeks",
    mergeName: "Nazwa scalonego indeksu",
    mergeFolder: "Folder docelowy",
    mergeNamePlaceholder: "Scalone odno\u015Bniki",
    mergeFolderPlaceholder: "Indeksator poj\u0119\u0107",
    mergeAtLeastTwo: "Wybierz co najmniej dwa indeksy g\u0142\xF3wne.",
    mergeCreated: "Utworzono scalony indeks g\u0142\xF3wny",
    mergeNoReferences: "Nie znaleziono odno\u015Bnik\xF3w w wybranych indeksach.",
    expandAll: "Rozwi\u0144 wszystko",
    collapseAll: "Zwi\u0144 wszystko",
    expandScope: "Rozwi\u0144 zakres",
    collapseScope: "Zwi\u0144 zakres",
    selectCrossReferences: "Wybierz strony g\u0142\xF3wne",
    selectAtLeastTwo: "Wybierz co najmniej dwa poj\u0119cia.",
    generateCrossReferences: "Utw\xF3rz indeks odno\u015Bnik\xF3w krzy\u017Cowych",
    documentsRelated: "Powi\u0105zane dokumenty",
    blocksRelated: "Powi\u0105zane bloki",
    crossReferencesCreated: "Indeks odno\u015Bnik\xF3w krzy\u017Cowych zaktualizowany",
    noMasterPages: "Nie znaleziono stron g\u0142\xF3wnych.",
    crossReferenceScopeMismatch: "Wybierz strony g\u0142\xF3wne z tego samego zakresu.",
    searchCrossReferences: "Wyszukaj dopasowania",
    crossReferenceSearchFailed: "Nie mo\u017Cna wyszuka\u0107 odno\u015Bnik\xF3w krzy\u017Cowych.",
    noCrossReferenceMatches: "Nie znaleziono dopasowa\u0144.",
    searchFirst: "Najpierw wyszukaj poj\u0119cie, zanim je przetworzysz.",
    nothingEnabled: "W\u0142\u0105cz co najmniej jedn\u0105 opcj\u0119 przetwarzania.",
    cancel: "Anuluj",
    confirm: "Przetw\xF3rz",
    confirmProcessing: "Potwierd\u017A przetwarzanie",
    masterPageName: "Nazwa strony g\u0142\xF3wnej",
    masterPageNameDesc: "Nazwa u\u017Cywana do utworzenia lub aktualizacji strony g\u0142\xF3wnej.",
    masterPageNameRequired: "Wprowad\u017A nazw\u0119 strony g\u0142\xF3wnej.",
    filesFound: "Znalezione pliki",
    occurrencesFound: "Znalezione wyst\u0105pienia",
    largeMatchWarning: "Znaleziono ponad 1 000 dopasowa\u0144. Przetwarzanie mo\u017Ce potrwa\u0107 d\u0142u\u017Cej.",
    processingFile: "Przetwarzany plik",
    processingComplete: "Przetwarzanie zako\u0144czone",
    filesModified: "Zmodyfikowane pliki",
    wikilinksCreated: "Utworzone wikilinki",
    hashtagsAdded: "Dodane hashtagi",
    masterPagesCreated: "Utworzone strony g\u0142\xF3wne",
    masterPagesUpdated: "Zaktualizowane strony g\u0142\xF3wne",
    globalIndexesCreated: "Utworzone globalne indeksy",
    globalIndexesUpdated: "Zaktualizowane globalne indeksy",
    processingFailed: "Przetwarzanie nie powiod\u0142o si\u0119. Sprawd\u017A konsol\u0119 dewelopersk\u0105.",
    starting: "Uruchamianie...",
    processingFiles: "Przetwarzanie plik\xF3w...",
    updatingMasters: "Aktualizowanie stron g\u0142\xF3wnych...",
    updatingIndex: "Aktualizowanie globalnego indeksu...",
    searching: "Wyszukiwanie...",
    searchingEntireVault: "Przeszukiwanie ca\u0142ego vault...",
    searchingSelectedScope: "Przeszukiwanie wybranego zakresu...",
    searchingConcept: "Wyszukiwanie poj\u0119cia...",
    searchingFolder: "Wyszukiwanie: {folder}",
    processingConcept: "Przetwarzanie poj\u0119cia...",
    processingButton: "Przetwarzanie...",
    exampleConcept: "Przyk\u0142ad: Corrosion Labs",
    collapseExpandScope: "Zwi\u0144 / rozwi\u0144 zakres",
    linksShort: "Linki",
    masterShort: "G\u0142\xF3wna",
    hashtagShort: "Hashtag",
    multipleMasters: "Istnieje kilka oddzielnych stron g\u0142\xF3wnych. Otw\xF3rz je z grup wynik\xF3w albo prze\u0142\u0105cz tryb na Razem.",
    masterMissing: "Strona g\u0142\xF3wna jeszcze nie istnieje.",
    multipleIndexes: "Istnieje kilka oddzielnych indeks\xF3w. Otw\xF3rz odpowiedni plik Concept Index.md z w\u0142a\u015Bciwego folderu.",
    indexMissing: "Globalny indeks poj\u0119\u0107 jeszcze nie istnieje.",
    settingsTitle: "Indeksator poj\u0119\u0107",
    language: "J\u0119zyk",
    languageDesc: "J\u0119zyk interfejsu panelu i ustawie\u0144 wtyczki.",
    masterFolder: "Folder stron g\u0142\xF3wnych",
    masterFolderDesc: "Lokalizacja, w kt\xF3rej przechowywane s\u0105 wszystkie strony g\u0142\xF3wne i indeksy, niezale\u017Cnie od zakresu wyszukiwania.",
    indexFilename: "Nazwa pliku globalnego indeksu",
    indexFilenameDesc: "Nazwa pliku u\u017Cywanego jako indeks poj\u0119\u0107.",
    ignoredFolders: "Ignorowane foldery",
    ignoredFoldersDesc: "Jeden folder wzgl\u0119dny wzgl\u0119dem vault na lini\u0119. Podfoldery s\u0105 ignorowane automatycznie.",
    blacklistedConcepts: "Wykluczone poj\u0119cia",
    blacklistedConceptsDesc: "Jedno wykluczone poj\u0119cie w wierszu. Wielko\u015B\u0107 liter nie ma znaczenia.",
    documentation: "Dokumentacja",
    openManual: "Otw\xF3rz instrukcj\u0119"
  },
  ja: {
    title: "\u30B3\u30F3\u30BB\u30D7\u30C8\u30A4\u30F3\u30C7\u30AF\u30B5\u30FC",
    concept: "\u30B3\u30F3\u30BB\u30D7\u30C8",
    search: "\u691C\u7D22",
    useSelection: "\u9078\u629E\u7BC4\u56F2\u3092\u4F7F\u7528",
    useShort: "\u4F7F\u7528",
    scope: "\u5BFE\u8C61\u7BC4\u56F2",
    allVault: "Vault \u5168\u4F53",
    allVaultDesc: "Vault \u5185\u306E\u3059\u3079\u3066\u306E Markdown \u30D5\u30A1\u30A4\u30EB\u3092\u5BFE\u8C61\u306B\u3057\u307E\u3059\u3002",
    processing: "\u51E6\u7406",
    together: "\u307E\u3068\u3081\u3066\u51E6\u7406",
    togetherDesc: "\u9078\u629E\u3057\u305F\u30D5\u30A9\u30EB\u30C0\u30FC\u30921\u3064\u306E\u30B3\u30FC\u30D1\u30B9\u3068\u3057\u3066\u6271\u3044\u307E\u3059\u3002",
    separate: "\u500B\u5225\u306B\u51E6\u7406",
    separateDesc: "\u9078\u629E\u3057\u305F\u5404\u30D5\u30A9\u30EB\u30C0\u30FC\u3092\u72EC\u7ACB\u3057\u305F\u30B3\u30FC\u30D1\u30B9\u3068\u3057\u3066\u89E3\u6790\u3057\u307E\u3059\u3002",
    options: "\u51E6\u7406\u30AA\u30D7\u30B7\u30E7\u30F3",
    createLinks: "Wikilink \u3092\u4F5C\u6210",
    createMaster: "\u30DE\u30B9\u30BF\u30FC\u30DA\u30FC\u30B8\u3092\u4F5C\u6210 / \u66F4\u65B0",
    createIndex: "\u30B0\u30ED\u30FC\u30D0\u30EB\u30B3\u30F3\u30BB\u30D7\u30C8\u30A4\u30F3\u30C7\u30C3\u30AF\u30B9\u3092\u4F5C\u6210 / \u66F4\u65B0",
    addHashtag: "\u30CF\u30C3\u30B7\u30E5\u30BF\u30B0\u3092\u8FFD\u52A0",
    updateMode: "\u30DE\u30B9\u30BF\u30FC\u30DA\u30FC\u30B8\u306E\u66F4\u65B0\u30E2\u30FC\u30C9",
    expandMode: "\u62E1\u5F35",
    synchronizeMode: "\u540C\u671F",
    process: "\u30B3\u30F3\u30BB\u30D7\u30C8\u3092\u51E6\u7406",
    indexMode: "\u7D22\u5F15",
    enterConcept: "\u30B3\u30F3\u30BB\u30D7\u30C8\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    selectFolder: "\u5C11\u306A\u304F\u3068\u30821\u3064\u306E\u30D5\u30A9\u30EB\u30C0\u30FC\u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    noSelection: "\u5148\u306B\u958B\u3044\u3066\u3044\u308B\u30CE\u30FC\u30C8\u5185\u306E\u30C6\u30AD\u30B9\u30C8\u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    ready: "\u5BFE\u8C61\u7BC4\u56F2\u3092\u9078\u629E\u3057\u3066\u30B3\u30F3\u30BB\u30D7\u30C8\u3092\u691C\u7D22\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    noMatches: "\u4E00\u81F4\u3059\u308B\u9805\u76EE\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3067\u3057\u305F\u3002",
    notes: "\u30CE\u30FC\u30C8",
    occurrences: "\u51FA\u73FE\u6570",
    entireVaultGroup: "Vault \u5168\u4F53",
    openCommand: "\u30B3\u30F3\u30BB\u30D7\u30C8\u30A4\u30F3\u30C7\u30AF\u30B5\u30FC\u3092\u958B\u304F",
    openMaster: "\u30DE\u30B9\u30BF\u30FC\u30DA\u30FC\u30B8\u3092\u958B\u304F",
    openIndex: "\u30B0\u30ED\u30FC\u30D0\u30EB\u30A4\u30F3\u30C7\u30C3\u30AF\u30B9\u3092\u958B\u304F",
    crossReferences: "\u76F8\u4E92\u53C2\u7167",
    mergeIndexes: "\u30A4\u30F3\u30C7\u30C3\u30AF\u30B9\u3092\u7D71\u5408",
    maintenance: "\u30E1\u30F3\u30C6\u30CA\u30F3\u30B9",
    analyzeChanges: "\u5909\u66F4\u3092\u5206\u6790",
    changeAnalysis: "\u5909\u66F4\u5206\u6790",
    existing: "\u5B58\u5728",
    deleted: "\u524A\u9664\u6E08\u307F",
    identifiers: "\u8B58\u5225\u5B50",
    hashtags: "\u30CF\u30C3\u30B7\u30E5\u30BF\u30B0",
    wikilinks: "Wikilink",
    sharedReferences: "\u5171\u6709\u53C2\u7167",
    protectedElements: "\u4FDD\u8B77\u3055\u308C\u305F\u8981\u7D20",
    pluginCreatedElements: "\u30D7\u30E9\u30B0\u30A4\u30F3\u4F5C\u6210\u8981\u7D20",
    noChanges: "\u767B\u9332\u3055\u308C\u305F\u5909\u66F4\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
    analysisFailed: "\u5909\u66F4\u3092\u5206\u6790\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002",
    previewCleanup: "\u30AF\u30EA\u30FC\u30F3\u30A2\u30C3\u30D7\u3092\u30D7\u30EC\u30D3\u30E5\u30FC",
    executeCleanup: "\u30AF\u30EA\u30FC\u30F3\u30A2\u30C3\u30D7\u3092\u5B9F\u884C",
    confirmCleanup: "\u30AF\u30EA\u30FC\u30F3\u30A2\u30C3\u30D7\u3092\u78BA\u8A8D",
    cleanupCompleted: "\u30AF\u30EA\u30FC\u30F3\u30A2\u30C3\u30D7\u5B8C\u4E86",
    cleanupPartial: "\u7AF6\u5408\u3042\u308A\u3067\u30AF\u30EA\u30FC\u30F3\u30A2\u30C3\u30D7\u5B8C\u4E86",
    cleanupNoRemovable: "\u524A\u9664\u53EF\u80FD\u306A\u8981\u7D20\u304C\u3042\u308A\u307E\u305B\u3093",
    selectMasterForCleanup: "\u30DE\u30B9\u30BF\u30FC\u30DA\u30FC\u30B8\u3092\u9078\u629E",
    cleanupPreview: "\u30AF\u30EA\u30FC\u30F3\u30A2\u30C3\u30D7\u306E\u30D7\u30EC\u30D3\u30E5\u30FC",
    remove: "\u524A\u9664",
    keepShared: "\u5171\u6709\u3092\u4FDD\u6301",
    keepProtected: "\u4FDD\u8B77\u3092\u4FDD\u6301",
    conflict: "\u7AF6\u5408",
    cleanupConflicts: "\u7AF6\u5408",
    crossReferencesTitle: "\u76F8\u4E92\u53C2\u7167",
    selectMergeIndexes: "\u30DE\u30B9\u30BF\u30FC\u30A4\u30F3\u30C7\u30C3\u30AF\u30B9\u3092\u9078\u629E",
    mergePreview: "\u7D71\u5408\u30A4\u30F3\u30C7\u30C3\u30AF\u30B9\u3092\u30D7\u30EC\u30D3\u30E5\u30FC",
    generateMergedIndex: "\u7D71\u5408\u30A4\u30F3\u30C7\u30C3\u30AF\u30B9\u3092\u751F\u6210",
    mergeName: "\u7D71\u5408\u30A4\u30F3\u30C7\u30C3\u30AF\u30B9\u540D",
    mergeFolder: "\u4FDD\u5B58\u5148\u30D5\u30A9\u30EB\u30C0\u30FC",
    mergeNamePlaceholder: "\u7D71\u5408\u3055\u308C\u305F\u53C2\u7167",
    mergeFolderPlaceholder: "\u30B3\u30F3\u30BB\u30D7\u30C8\u30A4\u30F3\u30C7\u30AF\u30B5\u30FC",
    mergeAtLeastTwo: "2\u3064\u4EE5\u4E0A\u306E\u30DE\u30B9\u30BF\u30FC\u30A4\u30F3\u30C7\u30C3\u30AF\u30B9\u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    mergeCreated: "\u7D71\u5408\u30DE\u30B9\u30BF\u30FC\u30A4\u30F3\u30C7\u30C3\u30AF\u30B9\u3092\u4F5C\u6210\u3057\u307E\u3057\u305F",
    mergeNoReferences: "\u9078\u629E\u3057\u305F\u30A4\u30F3\u30C7\u30C3\u30AF\u30B9\u306B\u53C2\u7167\u304C\u3042\u308A\u307E\u305B\u3093\u3002",
    expandAll: "\u3059\u3079\u3066\u5C55\u958B",
    collapseAll: "\u3059\u3079\u3066\u6298\u308A\u305F\u305F\u3080",
    expandScope: "\u5BFE\u8C61\u7BC4\u56F2\u3092\u5C55\u958B",
    collapseScope: "\u5BFE\u8C61\u7BC4\u56F2\u3092\u6298\u308A\u305F\u305F\u3080",
    selectCrossReferences: "\u30DE\u30B9\u30BF\u30FC\u30DA\u30FC\u30B8\u3092\u9078\u629E",
    selectAtLeastTwo: "2\u3064\u4EE5\u4E0A\u306E\u30B3\u30F3\u30BB\u30D7\u30C8\u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    generateCrossReferences: "\u76F8\u4E92\u53C2\u7167\u30A4\u30F3\u30C7\u30C3\u30AF\u30B9\u3092\u751F\u6210",
    documentsRelated: "\u95A2\u9023\u30C9\u30AD\u30E5\u30E1\u30F3\u30C8",
    blocksRelated: "\u95A2\u9023\u30D6\u30ED\u30C3\u30AF",
    crossReferencesCreated: "\u76F8\u4E92\u53C2\u7167\u30A4\u30F3\u30C7\u30C3\u30AF\u30B9\u3092\u66F4\u65B0\u3057\u307E\u3057\u305F",
    noMasterPages: "\u30DE\u30B9\u30BF\u30FC\u30DA\u30FC\u30B8\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002",
    crossReferenceScopeMismatch: "\u540C\u3058\u5BFE\u8C61\u7BC4\u56F2\u306E\u30DE\u30B9\u30BF\u30FC\u30DA\u30FC\u30B8\u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    searchCrossReferences: "\u4E00\u81F4\u3092\u691C\u7D22",
    crossReferenceSearchFailed: "\u76F8\u4E92\u53C2\u7167\u3092\u691C\u7D22\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002",
    noCrossReferenceMatches: "\u4E00\u81F4\u304C\u898B\u3064\u304B\u308A\u307E\u305B\u3093\u3002",
    searchFirst: "\u51E6\u7406\u3059\u308B\u524D\u306B\u30B3\u30F3\u30BB\u30D7\u30C8\u3092\u691C\u7D22\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    nothingEnabled: "\u5C11\u306A\u304F\u3068\u30821\u3064\u306E\u51E6\u7406\u30AA\u30D7\u30B7\u30E7\u30F3\u3092\u6709\u52B9\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    cancel: "\u30AD\u30E3\u30F3\u30BB\u30EB",
    confirm: "\u51E6\u7406",
    confirmProcessing: "\u51E6\u7406\u3092\u78BA\u8A8D",
    masterPageName: "\u30DE\u30B9\u30BF\u30FC\u30DA\u30FC\u30B8\u540D",
    masterPageNameDesc: "\u30DE\u30B9\u30BF\u30FC\u30DA\u30FC\u30B8\u306E\u4F5C\u6210\u307E\u305F\u306F\u66F4\u65B0\u306B\u4F7F\u7528\u3059\u308B\u540D\u524D\u3067\u3059\u3002",
    masterPageNameRequired: "\u30DE\u30B9\u30BF\u30FC\u30DA\u30FC\u30B8\u540D\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    filesFound: "\u898B\u3064\u304B\u3063\u305F\u30D5\u30A1\u30A4\u30EB",
    occurrencesFound: "\u898B\u3064\u304B\u3063\u305F\u51FA\u73FE\u7B87\u6240",
    largeMatchWarning: "1,000\u4EF6\u3092\u8D85\u3048\u308B\u4E00\u81F4\u304C\u898B\u3064\u304B\u308A\u307E\u3057\u305F\u3002\u51E6\u7406\u306B\u6642\u9593\u304C\u304B\u304B\u308B\u5834\u5408\u304C\u3042\u308A\u307E\u3059\u3002",
    processingFile: "\u51E6\u7406\u4E2D\u306E\u30D5\u30A1\u30A4\u30EB",
    processingComplete: "\u51E6\u7406\u304C\u5B8C\u4E86\u3057\u307E\u3057\u305F",
    filesModified: "\u5909\u66F4\u3055\u308C\u305F\u30D5\u30A1\u30A4\u30EB",
    wikilinksCreated: "\u4F5C\u6210\u3055\u308C\u305F Wikilink",
    hashtagsAdded: "\u8FFD\u52A0\u3055\u308C\u305F\u30CF\u30C3\u30B7\u30E5\u30BF\u30B0",
    masterPagesCreated: "\u4F5C\u6210\u3055\u308C\u305F\u30DE\u30B9\u30BF\u30FC\u30DA\u30FC\u30B8",
    masterPagesUpdated: "\u66F4\u65B0\u3055\u308C\u305F\u30DE\u30B9\u30BF\u30FC\u30DA\u30FC\u30B8",
    globalIndexesCreated: "\u4F5C\u6210\u3055\u308C\u305F\u30B0\u30ED\u30FC\u30D0\u30EB\u30A4\u30F3\u30C7\u30C3\u30AF\u30B9",
    globalIndexesUpdated: "\u66F4\u65B0\u3055\u308C\u305F\u30B0\u30ED\u30FC\u30D0\u30EB\u30A4\u30F3\u30C7\u30C3\u30AF\u30B9",
    processingFailed: "\u51E6\u7406\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002\u958B\u767A\u8005\u30B3\u30F3\u30BD\u30FC\u30EB\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002",
    starting: "\u958B\u59CB\u3057\u3066\u3044\u307E\u3059...",
    processingFiles: "\u30D5\u30A1\u30A4\u30EB\u3092\u51E6\u7406\u3057\u3066\u3044\u307E\u3059...",
    updatingMasters: "\u30DE\u30B9\u30BF\u30FC\u30DA\u30FC\u30B8\u3092\u66F4\u65B0\u3057\u3066\u3044\u307E\u3059...",
    updatingIndex: "\u30B0\u30ED\u30FC\u30D0\u30EB\u30A4\u30F3\u30C7\u30C3\u30AF\u30B9\u3092\u66F4\u65B0\u3057\u3066\u3044\u307E\u3059...",
    searching: "\u691C\u7D22\u4E2D...",
    searchingEntireVault: "Vault \u5168\u4F53\u3092\u691C\u7D22\u3057\u3066\u3044\u307E\u3059...",
    searchingSelectedScope: "\u9078\u629E\u3057\u305F\u5BFE\u8C61\u7BC4\u56F2\u3092\u691C\u7D22\u3057\u3066\u3044\u307E\u3059...",
    searchingConcept: "\u30B3\u30F3\u30BB\u30D7\u30C8\u3092\u691C\u7D22\u3057\u3066\u3044\u307E\u3059...",
    searchingFolder: "\u691C\u7D22\u4E2D: {folder}",
    processingConcept: "\u30B3\u30F3\u30BB\u30D7\u30C8\u3092\u51E6\u7406\u3057\u3066\u3044\u307E\u3059...",
    processingButton: "\u51E6\u7406\u4E2D...",
    exampleConcept: "\u4F8B: Corrosion Labs",
    collapseExpandScope: "\u5BFE\u8C61\u7BC4\u56F2\u3092\u6298\u308A\u305F\u305F\u3080 / \u5C55\u958B\u3059\u308B",
    linksShort: "\u30EA\u30F3\u30AF",
    masterShort: "\u30DE\u30B9\u30BF\u30FC",
    hashtagShort: "\u30CF\u30C3\u30B7\u30E5\u30BF\u30B0",
    multipleMasters: "\u8907\u6570\u306E\u500B\u5225\u30DE\u30B9\u30BF\u30FC\u30DA\u30FC\u30B8\u304C\u3042\u308A\u307E\u3059\u3002\u7D50\u679C\u30B0\u30EB\u30FC\u30D7\u304B\u3089\u958B\u304F\u304B\u3001\u300C\u307E\u3068\u3081\u3066\u51E6\u7406\u300D\u306B\u5207\u308A\u66FF\u3048\u3066\u304F\u3060\u3055\u3044\u3002",
    masterMissing: "\u30DE\u30B9\u30BF\u30FC\u30DA\u30FC\u30B8\u306F\u307E\u3060\u5B58\u5728\u3057\u307E\u305B\u3093\u3002",
    multipleIndexes: "\u8907\u6570\u306E\u500B\u5225\u30A4\u30F3\u30C7\u30C3\u30AF\u30B9\u304C\u3042\u308A\u307E\u3059\u3002\u8A72\u5F53\u30D5\u30A9\u30EB\u30C0\u30FC\u304B\u3089\u76EE\u7684\u306E Concept Index.md \u3092\u958B\u3044\u3066\u304F\u3060\u3055\u3044\u3002",
    indexMissing: "\u30B0\u30ED\u30FC\u30D0\u30EB\u30B3\u30F3\u30BB\u30D7\u30C8\u30A4\u30F3\u30C7\u30C3\u30AF\u30B9\u306F\u307E\u3060\u5B58\u5728\u3057\u307E\u305B\u3093\u3002",
    settingsTitle: "\u30B3\u30F3\u30BB\u30D7\u30C8\u30A4\u30F3\u30C7\u30AF\u30B5\u30FC",
    language: "\u8A00\u8A9E",
    languageDesc: "\u30D1\u30CD\u30EB\u3068\u30D7\u30E9\u30B0\u30A4\u30F3\u8A2D\u5B9A\u306E\u8868\u793A\u8A00\u8A9E\u3067\u3059\u3002",
    masterFolder: "\u30DE\u30B9\u30BF\u30FC\u30DA\u30FC\u30B8\u7528\u30D5\u30A9\u30EB\u30C0\u30FC",
    masterFolderDesc: "\u691C\u7D22\u7BC4\u56F2\u306B\u95A2\u4FC2\u306A\u304F\u3001\u3059\u3079\u3066\u306E\u30DE\u30B9\u30BF\u30FC\u30DA\u30FC\u30B8\u3068\u30A4\u30F3\u30C7\u30C3\u30AF\u30B9\u3092\u4FDD\u5B58\u3059\u308B\u5834\u6240\u3067\u3059\u3002",
    indexFilename: "\u30B0\u30ED\u30FC\u30D0\u30EB\u30A4\u30F3\u30C7\u30C3\u30AF\u30B9\u306E\u30D5\u30A1\u30A4\u30EB\u540D",
    indexFilenameDesc: "\u30B3\u30F3\u30BB\u30D7\u30C8\u30A4\u30F3\u30C7\u30C3\u30AF\u30B9\u306B\u4F7F\u7528\u3059\u308B\u30D5\u30A1\u30A4\u30EB\u540D\u3067\u3059\u3002",
    ignoredFolders: "\u7121\u8996\u3059\u308B\u30D5\u30A9\u30EB\u30C0\u30FC",
    ignoredFoldersDesc: "Vault \u76F8\u5BFE\u30D1\u30B9\u306E\u30D5\u30A9\u30EB\u30C0\u30FC\u30921\u884C\u306B1\u3064\u5165\u529B\u3057\u307E\u3059\u3002\u30B5\u30D6\u30D5\u30A9\u30EB\u30C0\u30FC\u3082\u81EA\u52D5\u7684\u306B\u7121\u8996\u3055\u308C\u307E\u3059\u3002",
    blacklistedConcepts: "\u9664\u5916\u3059\u308B\u30B3\u30F3\u30BB\u30D7\u30C8",
    blacklistedConceptsDesc: "\u9664\u5916\u3059\u308B\u30B3\u30F3\u30BB\u30D7\u30C8\u30921\u884C\u306B1\u3064\u5165\u529B\u3057\u307E\u3059\u3002\u5927\u6587\u5B57\u3068\u5C0F\u6587\u5B57\u306F\u533A\u5225\u3057\u307E\u305B\u3093\u3002",
    documentation: "\u30C9\u30AD\u30E5\u30E1\u30F3\u30C8",
    openManual: "\u30DE\u30CB\u30E5\u30A2\u30EB\u3092\u958B\u304F"
  },
  "zh-CN": {
    title: "\u6982\u5FF5\u7D22\u5F15\u5668",
    concept: "\u6982\u5FF5",
    search: "\u641C\u7D22",
    useSelection: "\u4F7F\u7528\u6240\u9009\u5185\u5BB9",
    useShort: "\u4F7F\u7528",
    scope: "\u8303\u56F4",
    allVault: "\u6574\u4E2A Vault",
    allVaultDesc: "\u5305\u542B Vault \u4E2D\u7684\u6240\u6709 Markdown \u6587\u4EF6\u3002",
    processing: "\u5904\u7406",
    together: "\u5408\u5E76\u5904\u7406",
    togetherDesc: "\u5C06\u6240\u9009\u6587\u4EF6\u5939\u4F5C\u4E3A\u4E00\u4E2A\u6574\u4F53\u8BED\u6599\u5E93\u5904\u7406\u3002",
    separate: "\u5206\u522B\u5904\u7406",
    separateDesc: "\u5C06\u6BCF\u4E2A\u6240\u9009\u6587\u4EF6\u5939\u4F5C\u4E3A\u72EC\u7ACB\u8BED\u6599\u5E93\u8FDB\u884C\u5206\u6790\u3002",
    options: "\u5904\u7406\u9009\u9879",
    createLinks: "\u521B\u5EFA Wikilink",
    createMaster: "\u521B\u5EFA/\u66F4\u65B0\u4E3B\u9875\u9762",
    createIndex: "\u521B\u5EFA/\u66F4\u65B0\u5168\u5C40\u6982\u5FF5\u7D22\u5F15",
    addHashtag: "\u6DFB\u52A0\u6807\u7B7E",
    updateMode: "\u4E3B\u9875\u9762\u66F4\u65B0\u6A21\u5F0F",
    expandMode: "\u6269\u5C55",
    synchronizeMode: "\u540C\u6B65",
    process: "\u5904\u7406\u6982\u5FF5",
    indexMode: "\u7D22\u5F15",
    enterConcept: "\u8BF7\u8F93\u5165\u6982\u5FF5\u3002",
    selectFolder: "\u8BF7\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u6587\u4EF6\u5939\u3002",
    noSelection: "\u8BF7\u5148\u5728\u6253\u5F00\u7684\u7B14\u8BB0\u4E2D\u9009\u62E9\u6587\u672C\u3002",
    ready: "\u8BF7\u9009\u62E9\u8303\u56F4\u5E76\u641C\u7D22\u4E00\u4E2A\u6982\u5FF5\u3002",
    noMatches: "\u672A\u627E\u5230\u5339\u914D\u9879\u3002",
    notes: "\u7B14\u8BB0",
    occurrences: "\u51FA\u73B0\u6B21\u6570",
    entireVaultGroup: "\u6574\u4E2A Vault",
    openCommand: "\u6253\u5F00\u6982\u5FF5\u7D22\u5F15\u5668",
    openMaster: "\u6253\u5F00\u4E3B\u9875\u9762",
    openIndex: "\u6253\u5F00\u5168\u5C40\u7D22\u5F15",
    crossReferences: "\u4EA4\u53C9\u5F15\u7528",
    mergeIndexes: "\u5408\u5E76\u7D22\u5F15",
    maintenance: "\u7EF4\u62A4",
    analyzeChanges: "\u5206\u6790\u66F4\u6539",
    changeAnalysis: "\u66F4\u6539\u5206\u6790",
    existing: "\u5B58\u5728",
    deleted: "\u5DF2\u5220\u9664",
    identifiers: "\u6807\u8BC6\u7B26",
    hashtags: "\u6807\u7B7E",
    wikilinks: "Wikilink",
    sharedReferences: "\u5171\u4EAB\u5F15\u7528",
    protectedElements: "\u53D7\u4FDD\u62A4\u5143\u7D20",
    pluginCreatedElements: "\u63D2\u4EF6\u521B\u5EFA\u7684\u5143\u7D20",
    noChanges: "\u672A\u627E\u5230\u5DF2\u767B\u8BB0\u7684\u66F4\u6539\u3002",
    analysisFailed: "\u65E0\u6CD5\u5206\u6790\u66F4\u6539\u3002",
    previewCleanup: "\u9884\u89C8\u6E05\u7406",
    executeCleanup: "\u6267\u884C\u6E05\u7406",
    confirmCleanup: "\u786E\u8BA4\u6E05\u7406",
    cleanupCompleted: "\u6E05\u7406\u5B8C\u6210",
    cleanupPartial: "\u6E05\u7406\u5B8C\u6210\uFF0C\u4F46\u5B58\u5728\u51B2\u7A81",
    cleanupNoRemovable: "\u672A\u627E\u5230\u53EF\u5220\u9664\u7684\u5143\u7D20",
    selectMasterForCleanup: "\u9009\u62E9\u4E3B\u9875\u9762",
    cleanupPreview: "\u6E05\u7406\u9884\u89C8",
    remove: "\u5220\u9664",
    keepShared: "\u4FDD\u7559\u5171\u4EAB\u9879",
    keepProtected: "\u4FDD\u7559\u53D7\u4FDD\u62A4\u9879",
    conflict: "\u51B2\u7A81",
    cleanupConflicts: "\u51B2\u7A81",
    crossReferencesTitle: "\u4EA4\u53C9\u5F15\u7528",
    selectMergeIndexes: "\u9009\u62E9\u4E3B\u7D22\u5F15",
    mergePreview: "\u9884\u89C8\u5408\u5E76\u7D22\u5F15",
    generateMergedIndex: "\u751F\u6210\u5408\u5E76\u7D22\u5F15",
    mergeName: "\u5408\u5E76\u7D22\u5F15\u540D\u79F0",
    mergeFolder: "\u76EE\u6807\u6587\u4EF6\u5939",
    mergeNamePlaceholder: "\u5408\u5E76\u5F15\u7528",
    mergeFolderPlaceholder: "\u6982\u5FF5\u7D22\u5F15\u5668",
    mergeAtLeastTwo: "\u8BF7\u81F3\u5C11\u9009\u62E9\u4E24\u4E2A\u4E3B\u7D22\u5F15\u3002",
    mergeCreated: "\u5408\u5E76\u4E3B\u7D22\u5F15\u5DF2\u521B\u5EFA",
    mergeNoReferences: "\u6240\u9009\u7D22\u5F15\u4E2D\u6CA1\u6709\u627E\u5230\u5F15\u7528\u3002",
    expandAll: "\u5C55\u5F00\u5168\u90E8",
    collapseAll: "\u6298\u53E0\u5168\u90E8",
    expandScope: "\u5C55\u5F00\u8303\u56F4",
    collapseScope: "\u6298\u53E0\u8303\u56F4",
    selectCrossReferences: "\u9009\u62E9\u4E3B\u9875\u9762",
    selectAtLeastTwo: "\u8BF7\u81F3\u5C11\u9009\u62E9\u4E24\u4E2A\u6982\u5FF5\u3002",
    generateCrossReferences: "\u751F\u6210\u4EA4\u53C9\u5F15\u7528\u7D22\u5F15",
    documentsRelated: "\u76F8\u5173\u6587\u6863",
    blocksRelated: "\u76F8\u5173\u5757",
    crossReferencesCreated: "\u4EA4\u53C9\u5F15\u7528\u7D22\u5F15\u5DF2\u66F4\u65B0",
    noMasterPages: "\u672A\u627E\u5230\u4E3B\u9875\u9762\u3002",
    crossReferenceScopeMismatch: "\u8BF7\u9009\u62E9\u540C\u4E00\u8303\u56F4\u5185\u7684\u4E3B\u9875\u9762\u3002",
    searchCrossReferences: "\u641C\u7D22\u5339\u914D\u9879",
    crossReferenceSearchFailed: "\u65E0\u6CD5\u641C\u7D22\u4EA4\u53C9\u5F15\u7528\u3002",
    noCrossReferenceMatches: "\u672A\u627E\u5230\u5339\u914D\u9879\u3002",
    searchFirst: "\u8BF7\u5148\u641C\u7D22\u6982\u5FF5\uFF0C\u7136\u540E\u518D\u8FDB\u884C\u5904\u7406\u3002",
    nothingEnabled: "\u8BF7\u81F3\u5C11\u542F\u7528\u4E00\u4E2A\u5904\u7406\u9009\u9879\u3002",
    cancel: "\u53D6\u6D88",
    confirm: "\u5904\u7406",
    confirmProcessing: "\u786E\u8BA4\u5904\u7406",
    masterPageName: "\u4E3B\u9875\u9762\u540D\u79F0",
    masterPageNameDesc: "\u7528\u4E8E\u521B\u5EFA\u6216\u66F4\u65B0\u4E3B\u9875\u9762\u7684\u540D\u79F0\u3002",
    masterPageNameRequired: "\u8BF7\u8F93\u5165\u4E3B\u9875\u9762\u540D\u79F0\u3002",
    filesFound: "\u627E\u5230\u7684\u6587\u4EF6",
    occurrencesFound: "\u627E\u5230\u7684\u51FA\u73B0\u6B21\u6570",
    largeMatchWarning: "\u5339\u914D\u6570\u91CF\u8D85\u8FC7 1,000 \u4E2A\uFF0C\u5904\u7406\u53EF\u80FD\u9700\u8981\u4E00\u4E9B\u65F6\u95F4\u3002",
    processingFile: "\u6B63\u5728\u5904\u7406\u7684\u6587\u4EF6",
    processingComplete: "\u5904\u7406\u5B8C\u6210",
    filesModified: "\u5DF2\u4FEE\u6539\u6587\u4EF6",
    wikilinksCreated: "\u5DF2\u521B\u5EFA\u7684 Wikilink",
    hashtagsAdded: "\u5DF2\u6DFB\u52A0\u7684\u6807\u7B7E",
    masterPagesCreated: "\u5DF2\u521B\u5EFA\u7684\u4E3B\u9875\u9762",
    masterPagesUpdated: "\u5DF2\u66F4\u65B0\u7684\u4E3B\u9875\u9762",
    globalIndexesCreated: "\u5DF2\u521B\u5EFA\u7684\u5168\u5C40\u7D22\u5F15",
    globalIndexesUpdated: "\u5DF2\u66F4\u65B0\u7684\u5168\u5C40\u7D22\u5F15",
    processingFailed: "\u5904\u7406\u5931\u8D25\u3002\u8BF7\u68C0\u67E5\u5F00\u53D1\u8005\u63A7\u5236\u53F0\u3002",
    starting: "\u6B63\u5728\u542F\u52A8...",
    processingFiles: "\u6B63\u5728\u5904\u7406\u6587\u4EF6...",
    updatingMasters: "\u6B63\u5728\u66F4\u65B0\u4E3B\u9875\u9762...",
    updatingIndex: "\u6B63\u5728\u66F4\u65B0\u5168\u5C40\u7D22\u5F15...",
    searching: "\u6B63\u5728\u641C\u7D22...",
    searchingEntireVault: "\u6B63\u5728\u641C\u7D22\u6574\u4E2A Vault...",
    searchingSelectedScope: "\u6B63\u5728\u641C\u7D22\u6240\u9009\u8303\u56F4...",
    searchingConcept: "\u6B63\u5728\u641C\u7D22\u6982\u5FF5...",
    searchingFolder: "\u6B63\u5728\u641C\u7D22\uFF1A{folder}",
    processingConcept: "\u6B63\u5728\u5904\u7406\u6982\u5FF5...",
    processingButton: "\u5904\u7406\u4E2D...",
    exampleConcept: "\u793A\u4F8B\uFF1ACorrosion Labs",
    collapseExpandScope: "\u6298\u53E0 / \u5C55\u5F00\u8303\u56F4",
    linksShort: "\u94FE\u63A5",
    masterShort: "\u4E3B\u9875\u9762",
    hashtagShort: "\u6807\u7B7E",
    multipleMasters: "\u5B58\u5728\u591A\u4E2A\u72EC\u7ACB\u4E3B\u9875\u9762\u3002\u8BF7\u4ECE\u7ED3\u679C\u7EC4\u4E2D\u6253\u5F00\uFF0C\u6216\u5207\u6362\u5230\u201C\u5408\u5E76\u5904\u7406\u201D\u3002",
    masterMissing: "\u4E3B\u9875\u9762\u5C1A\u4E0D\u5B58\u5728\u3002",
    multipleIndexes: "\u5B58\u5728\u591A\u4E2A\u72EC\u7ACB\u7D22\u5F15\u3002\u8BF7\u4ECE\u5BF9\u5E94\u6587\u4EF6\u5939\u4E2D\u6253\u5F00\u6240\u9700\u7684 Concept Index.md\u3002",
    indexMissing: "\u5168\u5C40\u6982\u5FF5\u7D22\u5F15\u5C1A\u4E0D\u5B58\u5728\u3002",
    settingsTitle: "\u6982\u5FF5\u7D22\u5F15\u5668",
    language: "\u8BED\u8A00",
    languageDesc: "\u9762\u677F\u548C\u63D2\u4EF6\u8BBE\u7F6E\u7684\u754C\u9762\u8BED\u8A00\u3002",
    masterFolder: "\u4E3B\u9875\u9762\u6587\u4EF6\u5939",
    masterFolderDesc: "\u7528\u4E8E\u4FDD\u5B58\u6240\u6709\u4E3B\u9875\u9762\u548C\u7D22\u5F15\u7684\u4F4D\u7F6E\uFF0C\u4E0E\u641C\u7D22\u8303\u56F4\u65E0\u5173\u3002",
    indexFilename: "\u5168\u5C40\u7D22\u5F15\u6587\u4EF6\u540D",
    indexFilenameDesc: "\u7528\u4E8E\u6982\u5FF5\u7D22\u5F15\u7684\u6587\u4EF6\u540D\u3002",
    ignoredFolders: "\u5FFD\u7565\u7684\u6587\u4EF6\u5939",
    ignoredFoldersDesc: "\u6BCF\u884C\u8F93\u5165\u4E00\u4E2A\u76F8\u5BF9\u4E8E Vault \u7684\u6587\u4EF6\u5939\u8DEF\u5F84\u3002\u5176\u5B50\u6587\u4EF6\u5939\u4E5F\u4F1A\u81EA\u52A8\u5FFD\u7565\u3002",
    blacklistedConcepts: "\u6392\u9664\u7684\u6982\u5FF5",
    blacklistedConceptsDesc: "\u6BCF\u884C\u8F93\u5165\u4E00\u4E2A\u6392\u9664\u7684\u6982\u5FF5\u3002\u5339\u914D\u4E0D\u533A\u5206\u5927\u5C0F\u5199\u3002",
    documentation: "\u6587\u6863",
    openManual: "\u6253\u5F00\u624B\u518C"
  }
};
var DEFAULT_DATA = {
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
var ConfirmProcessModal = class extends import_obsidian.Modal {
  constructor(plugin, concept, groups, options, onConfirm) {
    super(plugin.app);
    this.plugin = plugin;
    this.concept = concept;
    this.groups = groups;
    this.options = options;
    this.onConfirm = onConfirm;
    this.masterPageName = this.getSuggestedMasterName();
  }
  getSuggestedMasterName() {
    const relativeFolders = Array.from(
      new Set(
        this.groups.flatMap(
          (group) => {
            var _a;
            return ((_a = group.folders) != null ? _a : []).map(
              (folder) => this.toVaultRelativePath(folder)
            );
          }
        )
      )
    ).filter((folder) => folder.length > 0);
    const folderPart = relativeFolders.length > 0 ? relativeFolders.join(" + ") : "General";
    return this.toValidFileName(
      `${this.concept} - ${folderPart}`
    );
  }
  toVaultRelativePath(path) {
    var _a, _b;
    const normalizedPath = path.replace(/\\/g, "/");
    const adapter = this.plugin.app.vault.adapter;
    const vaultRoot = ((_b = (_a = adapter.getBasePath) == null ? void 0 : _a.call(adapter)) != null ? _b : "").replace(/\\/g, "/").replace(/\/+$/, "");
    const rootPrefix = `${vaultRoot}/`;
    if (normalizedPath.toLowerCase().startsWith(
      rootPrefix.toLowerCase()
    )) {
      return normalizedPath.slice(rootPrefix.length);
    }
    return normalizedPath.replace(/^\/+/, "").replace(/^[A-Za-z]:\//, "");
  }
  toValidFileName(value) {
    return value.replace(/[\\/:*?"<>|]/g, "-").replace(/\s+/g, " ").trim();
  }
  onOpen() {
    const { contentEl } = this;
    const totalFiles = new Set(
      this.groups.flatMap(
        (group) => group.results.map((result) => result.file.path)
      )
    ).size;
    const totalOccurrences = this.groups.reduce(
      (sum, group) => sum + group.results.reduce(
        (groupSum, result) => groupSum + result.occurrences,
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
      text: `${this.plugin.t("filesFound")}: ${totalFiles} \xB7 ${this.plugin.t("occurrencesFound")}: ${totalOccurrences}`
    });
    if (totalOccurrences > 1e3) {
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
      const masterPageNameSetting = new import_obsidian.Setting(contentEl);
      masterPageNameSetting.settingEl.addClass(
        "concept-indexer-master-page-setting"
      );
      masterPageNameSetting.setName(this.plugin.t("masterPageName")).setDesc(this.plugin.t("masterPageNameDesc")).addText((text) => {
        text.setValue(this.masterPageName).onChange((value) => {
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
          this.options.masterUpdateMode === "expand" ? "expandMode" : "synchronizeMode"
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
    new import_obsidian.Setting(contentEl).addButton((button) => {
      button.setButtonText(this.plugin.t("cancel")).onClick(() => this.close());
    }).addButton((button) => {
      button.setButtonText(this.plugin.t("confirm")).setCta().onClick(() => {
        const masterPageName = this.masterPageName.trim();
        if (this.options.createMaster && !masterPageName) {
          new import_obsidian.Notice(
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
};
var ConceptIndexerView = class extends import_obsidian.ItemView {
  constructor(leaf, plugin) {
    var _a;
    super(leaf);
    this.concept = "";
    this.masterPageName = "";
    this.scopeAll = true;
    this.selectedFolders = /* @__PURE__ */ new Set();
    this.processingMode = "together";
    this.groups = [];
    this.expandedFolders = /* @__PURE__ */ new Set();
    this.createLinks = true;
    this.createMaster = true;
    this.addHashtag = false;
    this.masterUpdateMode = "expand";
    this.isProcessing = false;
    this.progressPhase = "";
    this.progressCurrent = 0;
    this.progressTotal = 0;
    this.progressFilePath = "";
    this.isSearching = false;
    this.searchPhase = "";
    this.searchCurrent = 0;
    this.searchTotal = 0;
    this.searchProgressLabel = null;
    this.searchProgressBar = null;
    this.processingProgressLabel = null;
    this.processingProgressBar = null;
    this.processingProgressFile = null;
    this.crossReferenceMode = false;
    this.mergeIndexesMode = false;
    this.crossSelectedPaths = /* @__PURE__ */ new Set();
    this.mergeSelectedPaths = /* @__PURE__ */ new Set();
    this.crossSelectedScope = "";
    this.crossReferencePlan = null;
    this.crossReferenceSearching = false;
    this.crossReferenceError = "";
    this.crossReferenceCollapsedScopes = /* @__PURE__ */ new Set();
    this.mergeMasterPlan = null;
    this.mergeMasterName = "";
    this.mergeMasterFolder = "";
    this.scopeCollapsed = false;
    this.plugin = plugin;
    this.mergeMasterName = this.plugin.t("mergeNamePlaceholder");
    this.mergeMasterFolder = this.plugin.getMasterFolderName();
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
    this.masterUpdateMode = (_a = state.masterUpdateMode) != null ? _a : "expand";
    this.scopeCollapsed = state.scopeCollapsed;
  }
  getViewType() {
    return VIEW_TYPE_CONCEPT_INDEXER;
  }
  getDisplayText() {
    return this.plugin.t("title");
  }
  getIcon() {
    return "concept-indexer-icon";
  }
  async onOpen() {
    this.initializeExpandedFolders();
    await this.render();
  }
  persistUiState() {
    void this.plugin.updateUiState({
      concept: this.concept,
      scopeAll: this.scopeAll,
      selectedFolders: Array.from(this.selectedFolders),
      processingMode: this.processingMode,
      createLinks: this.createLinks,
      createMaster: this.createMaster,
      addHashtag: this.addHashtag,
      masterUpdateMode: this.masterUpdateMode,
      scopeCollapsed: this.scopeCollapsed
    });
  }
  requestRender() {
    this.render().catch((error) => {
      console.error("Failed to render Concept Indexer view", error);
    });
  }
  initializeExpandedFolders() {
    const tree = this.buildFolderTree();
    for (const node of tree) {
      if (node.children.length > 0) {
        this.expandedFolders.add(node.path);
      }
    }
  }
  buildFolderTree() {
    const folderPaths = /* @__PURE__ */ new Set();
    for (const file of this.app.vault.getMarkdownFiles()) {
      if (this.plugin.isMasterPage(file.path) || this.plugin.isIgnoredPath(file.path)) {
        continue;
      }
      const parts = file.path.split("/");
      if (parts.length <= 1) {
        continue;
      }
      parts.pop();
      let currentPath = "";
      for (const part of parts) {
        currentPath = currentPath ? `${currentPath}/${part}` : part;
        if (this.plugin.isMasterFolderPath(currentPath) || this.plugin.isIgnoredPath(currentPath)) {
          break;
        }
        folderPaths.add(currentPath);
      }
    }
    const nodeMap = /* @__PURE__ */ new Map();
    for (const path of folderPaths) {
      const parts = path.split("/");
      const name = parts[parts.length - 1];
      nodeMap.set(path, {
        path,
        name,
        children: []
      });
    }
    const roots = [];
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
    const sortNodes = (nodes) => {
      nodes.sort((a, b) => a.name.localeCompare(b.name));
      for (const node of nodes) {
        sortNodes(node.children);
      }
    };
    sortNodes(roots);
    return roots;
  }
  getSelectedFolderList() {
    return Array.from(this.selectedFolders).sort(
      (a, b) => a.localeCompare(b)
    );
  }
  toggleFolderSelection(folderPath, selected) {
    if (selected) {
      for (const existing of Array.from(this.selectedFolders)) {
        if (existing.startsWith(`${folderPath}/`)) {
          this.selectedFolders.delete(existing);
        }
      }
      const hasSelectedAncestor = Array.from(
        this.selectedFolders
      ).some(
        (existing) => folderPath.startsWith(`${existing}/`)
      );
      if (!hasSelectedAncestor) {
        this.selectedFolders.add(folderPath);
      }
    } else {
      this.selectedFolders.delete(folderPath);
    }
    this.groups = [];
    this.persistUiState();
    this.render().catch((error) => {
      console.error("Failed to render Concept Indexer view", error);
    });
  }
  renderFolderTree(container, nodes, depth = 0) {
    for (const node of nodes) {
      const row = container.createDiv({
        cls: "concept-indexer-folder-row"
      });
      row.addClass("concept-indexer-folder-row-layout");
      row.setCssProps({
        "--concept-indexer-folder-indent": `${depth * 18}px`
      });
      const hasChildren = node.children.length > 0;
      const expander = row.createSpan({
        text: hasChildren ? this.expandedFolders.has(node.path) ? "\u25BE" : "\u25B8" : ""
      });
      expander.addClass(
        hasChildren ? "concept-indexer-folder-expander" : "concept-indexer-folder-expander-empty"
      );
      if (hasChildren) {
        expander.addEventListener("click", () => {
          if (this.expandedFolders.has(node.path)) {
            this.expandedFolders.delete(node.path);
          } else {
            this.expandedFolders.add(node.path);
          }
          this.render().catch((error) => {
            console.error("Failed to render Concept Indexer view", error);
          });
        });
      }
      const checkbox = row.createEl("input", {
        type: "checkbox"
      });
      const selectedByAncestor = Array.from(
        this.selectedFolders
      ).some(
        (folder) => node.path.startsWith(`${folder}/`)
      );
      checkbox.checked = this.scopeAll || this.selectedFolders.has(node.path) || selectedByAncestor;
      checkbox.disabled = this.scopeAll || selectedByAncestor;
      checkbox.addEventListener("change", () => {
        this.toggleFolderSelection(
          node.path,
          checkbox.checked
        );
      });
      const label = row.createSpan({
        text: node.name
      });
      label.addClass("concept-indexer-folder-label");
      label.addEventListener("click", () => {
        if (this.scopeAll || selectedByAncestor) {
          return;
        }
        this.toggleFolderSelection(
          node.path,
          !this.selectedFolders.has(node.path)
        );
      });
      if (hasChildren && this.expandedFolders.has(node.path)) {
        this.renderFolderTree(
          container,
          node.children,
          depth + 1
        );
      }
    }
  }
  getEditorSelection() {
    return this.plugin.getEditorSelection();
  }
  async runSearchFromView(concept) {
    if (!concept) {
      new import_obsidian.Notice(this.plugin.t("enterConcept"));
      return;
    }
    if (!this.scopeAll && this.selectedFolders.size === 0) {
      new import_obsidian.Notice(this.plugin.t("selectFolder"));
      return;
    }
    this.concept = concept;
    this.persistUiState();
    this.isSearching = true;
    this.searchPhase = this.plugin.t("searching");
    this.searchCurrent = 0;
    this.searchTotal = 0;
    this.groups = [];
    await this.render();
    try {
      if (this.scopeAll) {
        const results = await this.plugin.searchConcept(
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
      if (this.processingMode === "separate" && folders.length > 1) {
        const groups = [];
        for (const folder of folders) {
          const results = await this.plugin.searchConcept(
            concept,
            [folder],
            (progress) => {
              this.searchPhase = this.plugin.t("searchingFolder").replace("{folder}", folder);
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
        const results = await this.plugin.searchConcept(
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
      await this.render();
    }
  }
  toggleCrossReferenceMode() {
    const nextMode = !this.crossReferenceMode;
    this.crossReferenceMode = nextMode;
    this.mergeIndexesMode = false;
    if (!nextMode) {
      this.crossReferencePlan = null;
      this.crossReferenceError = "";
      this.crossReferenceSearching = false;
    }
    this.render().catch((error) => {
      console.error("Failed to render Concept Indexer view", error);
    });
  }
  toggleMergeIndexesMode() {
    const nextMode = !this.mergeIndexesMode;
    this.mergeIndexesMode = nextMode;
    this.crossReferenceMode = false;
    if (!nextMode) {
      this.mergeMasterPlan = null;
    }
    this.render().catch((error) => {
      console.error("Failed to render Concept Indexer view", error);
    });
  }
  async previewMergedIndexes() {
    if (this.mergeSelectedPaths.size < 2) {
      new import_obsidian.Notice(this.plugin.t("mergeAtLeastTwo"));
      return;
    }
    try {
      this.mergeMasterPlan = await this.plugin.previewMergedMasterIndexes(
        Array.from(this.mergeSelectedPaths)
      );
    } catch (error) {
      new import_obsidian.Notice(
        `${this.plugin.t("mergeNoReferences")} ${error instanceof Error ? error.message : ""}`
      );
    }
    await this.render();
  }
  async generateMergedIndex() {
    if (!this.mergeMasterPlan || this.mergeSelectedPaths.size < 2) {
      return;
    }
    const name = this.mergeMasterName.trim();
    const folder = this.mergeMasterFolder.trim().replace(/^\/|\/$/g, "");
    if (!name || !folder) {
      return;
    }
    try {
      await this.plugin.generateMergedMasterIndex(
        Array.from(this.mergeSelectedPaths),
        name,
        folder
      );
      new import_obsidian.Notice(this.plugin.t("mergeCreated"));
      this.mergeMasterPlan = null;
    } catch (error) {
      new import_obsidian.Notice(
        `${this.plugin.t("mergeNoReferences")} ${error instanceof Error ? error.message : ""}`
      );
    }
    await this.render();
  }
  async searchCrossReferences() {
    if (this.crossSelectedPaths.size < 2) {
      new import_obsidian.Notice(this.plugin.t("selectAtLeastTwo"));
      return;
    }
    const requestedPaths = Array.from(this.crossSelectedPaths);
    this.crossReferenceSearching = true;
    this.crossReferencePlan = null;
    this.crossReferenceError = "";
    await this.render();
    try {
      const plan = await this.plugin.previewCrossReferenceIndex(
        requestedPaths
      );
      if (requestedPaths.length !== this.crossSelectedPaths.size || requestedPaths.some(
        (path) => !this.crossSelectedPaths.has(path)
      )) {
        return;
      }
      this.crossReferencePlan = plan;
    } catch (error) {
      this.crossReferenceError = `${this.plugin.t("crossReferenceSearchFailed")} ${error instanceof Error ? error.message : ""}`;
    } finally {
      this.crossReferenceSearching = false;
      await this.render();
    }
  }
  async generateCrossReferences() {
    const plan = this.crossReferencePlan;
    if (!plan || plan.documentCount === 0 && plan.blockCount === 0) {
      return;
    }
    this.crossReferenceSearching = true;
    await this.render();
    try {
      await this.plugin.generateCrossReferenceIndex(
        Array.from(this.crossSelectedPaths)
      );
    } finally {
      this.crossReferenceSearching = false;
      await this.render();
    }
  }
  processConcept() {
    if (!this.concept || this.groups.length === 0) {
      new import_obsidian.Notice(this.plugin.t("searchFirst"));
      return;
    }
    const options = {
      createLinks: this.createLinks,
      createMaster: this.createMaster,
      addHashtag: this.addHashtag,
      masterUpdateMode: this.masterUpdateMode
    };
    if (!options.createLinks && !options.createMaster && !options.addHashtag) {
      new import_obsidian.Notice(this.plugin.t("nothingEnabled"));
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
  async runProcessing(options, masterPageName) {
    this.masterPageName = masterPageName;
    this.isProcessing = true;
    this.progressPhase = this.plugin.t("starting");
    this.progressCurrent = 0;
    this.progressTotal = 0;
    this.progressFilePath = "";
    await this.render();
    try {
      const summary = await this.plugin.processConcept(
        this.concept,
        this.groups,
        options,
        masterPageName,
        (progress) => {
          var _a;
          this.progressPhase = progress.phase;
          this.progressCurrent = progress.current;
          this.progressTotal = progress.total;
          this.progressFilePath = (_a = progress.filePath) != null ? _a : "";
          this.updateProcessingProgressDisplay();
        }
      );
      new import_obsidian.Notice(
        `${this.plugin.t("processingComplete")}
${this.plugin.t("filesModified")}: ${summary.filesModified}
${this.plugin.t("wikilinksCreated")}: ${summary.wikilinksCreated}
${this.plugin.t("hashtagsAdded")}: ${summary.hashtagsAdded}
${this.plugin.t("masterPagesCreated")}: ${summary.masterPagesCreated}
${this.plugin.t("masterPagesUpdated")}: ${summary.masterPagesUpdated}
${this.plugin.t("globalIndexesCreated")}: ${summary.globalIndexesCreated}
${this.plugin.t("globalIndexesUpdated")}: ${summary.globalIndexesUpdated}`,
        1e4
      );
      await this.runSearchFromView(this.concept);
    } catch (error) {
      console.error(
        "[Concept Indexer] Processing failed",
        error
      );
      new import_obsidian.Notice(
        `${this.plugin.t("processingFailed")} ${error instanceof Error ? error.message : ""}`,
        8e3
      );
    } finally {
      this.isProcessing = false;
      this.progressPhase = "";
      this.progressCurrent = 0;
      this.progressTotal = 0;
      this.progressFilePath = "";
      await this.render();
    }
  }
  updateSearchProgressDisplay() {
    if (this.searchProgressLabel) {
      this.searchProgressLabel.textContent = `${this.searchPhase} ` + (this.searchTotal > 0 ? `${this.searchCurrent}/${this.searchTotal}` : "");
    }
    if (this.searchProgressBar) {
      this.searchProgressBar.max = Math.max(this.searchTotal, 1);
      this.searchProgressBar.value = this.searchCurrent;
      this.searchProgressBar.hidden = this.searchTotal <= 0;
    }
  }
  updateProcessingProgressDisplay() {
    if (this.processingProgressLabel) {
      this.processingProgressLabel.textContent = `${this.progressPhase} ` + (this.progressTotal > 0 ? `${this.progressCurrent}/${this.progressTotal}` : "");
    }
    if (this.processingProgressBar) {
      this.processingProgressBar.max = Math.max(this.progressTotal, 1);
      this.processingProgressBar.value = this.progressCurrent;
      this.processingProgressBar.hidden = this.progressTotal <= 0;
    }
    if (this.processingProgressFile) {
      this.processingProgressFile.textContent = this.progressFilePath ? `${this.plugin.t("processingFile")}: ${this.progressFilePath}` : "";
      this.processingProgressFile.hidden = !this.progressFilePath;
    }
  }
  async renderCrossReferenceScope(container, allowDifferentScopes = false) {
    var _a;
    const candidates = await this.plugin.getExistingMasterPageCandidates();
    const selectedPaths = this.mergeIndexesMode ? this.mergeSelectedPaths : this.crossSelectedPaths;
    const list = container.createDiv();
    list.addClass("concept-indexer-cross-scope-list");
    if (candidates.length === 0) {
      list.createEl("p", {
        text: this.plugin.t("noMasterPages")
      });
      return;
    }
    const grouped = /* @__PURE__ */ new Map();
    for (const candidate of candidates) {
      const group = (_a = grouped.get(candidate.scope)) != null ? _a : [];
      group.push(candidate);
      grouped.set(candidate.scope, group);
    }
    const controls = container.createDiv();
    controls.addClass("concept-indexer-cross-controls");
    const expandAllButton = controls.createEl("button", {
      text: this.plugin.t("expandAll")
    });
    expandAllButton.addClass("concept-indexer-flex-fill");
    expandAllButton.addEventListener("click", () => {
      this.crossReferenceCollapsedScopes.clear();
      list.querySelectorAll(
        ".concept-indexer-cross-scope-group"
      ).forEach((group) => {
        const rows = group.querySelector("div");
        if (rows) {
          rows.hidden = false;
        }
      });
      list.querySelectorAll(
        ".concept-indexer-cross-scope-heading"
      ).forEach((heading) => {
        this.setCrossReferenceScopeHeadingState(heading, false);
      });
    });
    const collapseAllButton = controls.createEl("button", {
      text: this.plugin.t("collapseAll")
    });
    collapseAllButton.addClass("concept-indexer-flex-fill");
    collapseAllButton.addEventListener("click", () => {
      for (const scope of grouped.keys()) {
        this.crossReferenceCollapsedScopes.add(scope);
      }
      list.querySelectorAll(
        ".concept-indexer-cross-scope-group"
      ).forEach((group) => {
        const rows = group.querySelector("div");
        if (rows) {
          rows.hidden = true;
        }
      });
      list.querySelectorAll(
        ".concept-indexer-cross-scope-heading"
      ).forEach((heading) => {
        this.setCrossReferenceScopeHeadingState(heading, true);
      });
    });
    container.insertBefore(controls, list);
    for (const [scope, group] of grouped) {
      const scopeGroup = list.createDiv();
      scopeGroup.addClass("concept-indexer-cross-scope-group");
      const heading = scopeGroup.createEl("button", {
        attr: { type: "button" }
      });
      heading.addClass("concept-indexer-cross-scope-heading");
      const collapsed = this.crossReferenceCollapsedScopes.has(scope);
      this.setCrossReferenceScopeHeadingState(
        heading,
        collapsed,
        scope || this.plugin.t("allVault")
      );
      if (group.some(
        (candidate) => selectedPaths.has(candidate.file.path)
      )) {
        heading.addClass("mod-cta");
      }
      const rows = scopeGroup.createDiv();
      rows.hidden = collapsed;
      heading.addEventListener("click", () => {
        const nextCollapsed = !this.crossReferenceCollapsedScopes.has(scope);
        if (nextCollapsed) {
          this.crossReferenceCollapsedScopes.add(scope);
        } else {
          this.crossReferenceCollapsedScopes.delete(scope);
        }
        rows.hidden = nextCollapsed;
        this.setCrossReferenceScopeHeadingState(
          heading,
          nextCollapsed
        );
      });
      for (const candidate of group) {
        const row = rows.createEl("label");
        row.addClass("concept-indexer-cross-scope-row");
        const checkbox = row.createEl("input", {
          type: "checkbox"
        });
        checkbox.checked = selectedPaths.has(
          candidate.file.path
        );
        checkbox.disabled = !allowDifferentScopes && this.crossSelectedScope !== "" && candidate.scope !== this.crossSelectedScope && !checkbox.checked;
        row.appendText(` ${candidate.concept}`);
        checkbox.addEventListener("change", () => {
          if (checkbox.checked) {
            if (!allowDifferentScopes) {
              if (!this.crossSelectedScope) {
                this.crossSelectedScope = candidate.scope;
              }
              if (candidate.scope !== this.crossSelectedScope) {
                checkbox.checked = false;
                return;
              }
            }
            selectedPaths.add(
              candidate.file.path
            );
          } else {
            selectedPaths.delete(
              candidate.file.path
            );
            if (selectedPaths.size === 0) {
              this.crossSelectedScope = "";
            }
          }
          const groupHasSelection = group.some(
            (groupCandidate) => selectedPaths.has(
              groupCandidate.file.path
            )
          );
          heading.toggleClass(
            "mod-cta",
            groupHasSelection
          );
          this.crossReferencePlan = null;
          this.crossReferenceError = "";
          this.mergeMasterPlan = null;
          this.render().catch((error) => {
            console.error("Failed to render Concept Indexer view", error);
          });
        });
      }
    }
  }
  setCrossReferenceScopeHeadingState(heading, collapsed, label) {
    var _a, _b;
    const scopeLabel = (_b = label != null ? label : (_a = heading.textContent) == null ? void 0 : _a.replace(/^[▸▾] /, "")) != null ? _b : "";
    heading.textContent = `${collapsed ? "\u25B8" : "\u25BE"} ${scopeLabel}`;
    heading.setAttribute(
      "aria-expanded",
      String(!collapsed)
    );
    heading.setAttribute(
      "aria-label",
      `${collapsed ? this.plugin.t("expandScope") : this.plugin.t("collapseScope")}: ${scopeLabel}`
    );
  }
  renderMergedIndexResults(container) {
    const nameSetting = new import_obsidian.Setting(container).setName(this.plugin.t("mergeName")).addText((text) => {
      text.setPlaceholder(
        this.plugin.t("mergeNamePlaceholder")
      ).setValue(this.mergeMasterName).onChange((value) => {
        this.mergeMasterName = value;
      });
    });
    nameSetting.settingEl.addClass(
      "concept-indexer-master-page-setting"
    );
    const folderSetting = new import_obsidian.Setting(container).setName(this.plugin.t("mergeFolder")).addText((text) => {
      text.setPlaceholder(
        this.plugin.t("mergeFolderPlaceholder")
      ).setValue(this.mergeMasterFolder).onChange((value) => {
        this.mergeMasterFolder = value;
      });
    });
    folderSetting.settingEl.addClass(
      "concept-indexer-master-page-setting"
    );
    const controls = container.createDiv();
    controls.addClass("concept-indexer-cross-controls");
    const previewButton = controls.createEl("button", {
      text: this.plugin.t("mergePreview")
    });
    previewButton.addClass("concept-indexer-flex-fill");
    previewButton.disabled = this.mergeSelectedPaths.size < 2;
    previewButton.addEventListener("click", () => {
      void this.previewMergedIndexes();
    });
    const generateButton = controls.createEl("button", {
      text: this.plugin.t("generateMergedIndex")
    });
    generateButton.addClass("concept-indexer-flex-fill");
    generateButton.disabled = !this.mergeMasterPlan || this.mergeSelectedPaths.size < 2;
    generateButton.addEventListener("click", () => {
      void this.generateMergedIndex();
    });
    const results = container.createDiv();
    results.addClass("concept-indexer-cross-results");
    const plan = this.mergeMasterPlan;
    if (!plan) {
      return;
    }
    results.createEl("p", {
      text: `${this.plugin.t("documentsRelated")}: ${plan.documentCount}`
    });
    results.createEl("p", {
      text: `${this.plugin.t("occurrencesFound")}: ${plan.referenceCount}`
    });
    if (plan.documentCount === 0) {
      results.createEl("p", {
        text: this.plugin.t("mergeNoReferences")
      });
      return;
    }
    const previewContent = plan.content.replace(
      /^# .*$/m,
      `# ${this.mergeMasterName.trim() || this.plugin.t("mergeNamePlaceholder")}`
    );
    results.createEl("pre", { text: previewContent });
  }
  renderCrossReferenceResults(container) {
    const controls = container.createDiv();
    controls.addClass("concept-indexer-cross-controls");
    const searchButton = controls.createEl("button", {
      text: this.plugin.t("searchCrossReferences")
    });
    searchButton.addClass("mod-cta");
    searchButton.disabled = this.crossSelectedPaths.size < 2 || this.crossReferenceSearching;
    searchButton.addClass("concept-indexer-flex-fill");
    searchButton.addEventListener("click", () => {
      void this.searchCrossReferences();
    });
    const generateButton = controls.createEl("button", {
      text: this.plugin.t("generateCrossReferences")
    });
    generateButton.disabled = !this.crossReferencePlan || this.crossReferencePlan.documentCount === 0 && this.crossReferencePlan.blockCount === 0 || this.crossReferenceSearching;
    generateButton.addClass("concept-indexer-flex-fill");
    generateButton.addEventListener("click", () => {
      void this.generateCrossReferences();
    });
    const results = container.createDiv();
    results.addClass("concept-indexer-cross-results");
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
      text: `${this.plugin.t("documentsRelated")}: ${plan.documentCount}`
    });
    results.createEl("p", {
      text: `${this.plugin.t("blocksRelated")}: ${plan.blockCount}`
    });
    if (plan.documentCount === 0 && plan.blockCount === 0) {
      results.createEl("p", {
        text: this.plugin.t("noCrossReferenceMatches")
      });
      return;
    }
    const renderResultSection = (title, items) => {
      results.createEl("strong", { text: title });
      const list = results.createEl("ul");
      list.addClass("concept-indexer-cross-result-list");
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
  async render() {
    const container = this.containerEl.children[1];
    container.empty();
    this.searchProgressLabel = null;
    this.searchProgressBar = null;
    this.processingProgressLabel = null;
    this.processingProgressBar = null;
    this.processingProgressFile = null;
    container.addClass("concept-indexer-view-container");
    const header = container.createDiv();
    header.addClass("concept-indexer-header");
    const logo = header.createEl("img", {
      attr: {
        src: this.plugin.getLogoResourcePath(),
        alt: this.plugin.t("title")
      }
    });
    logo.addClass("concept-indexer-logo");
    const modeRow = container.createDiv();
    modeRow.addClass("concept-indexer-mode-row");
    const indexModeButton = modeRow.createEl("button", {
      text: this.plugin.t("indexMode")
    });
    indexModeButton.addClass("concept-indexer-flex-fill");
    if (!this.crossReferenceMode && !this.mergeIndexesMode) {
      indexModeButton.addClass("mod-cta");
    }
    indexModeButton.addEventListener("click", () => {
      if (this.crossReferenceMode) {
        this.toggleCrossReferenceMode();
      } else if (this.mergeIndexesMode) {
        this.toggleMergeIndexesMode();
      }
    });
    const crossModeButton = modeRow.createEl("button", {
      text: this.plugin.t("crossReferences")
    });
    crossModeButton.addClass("concept-indexer-flex-fill");
    if (this.crossReferenceMode) {
      crossModeButton.addClass("mod-cta");
    }
    crossModeButton.addEventListener("click", () => {
      if (!this.crossReferenceMode) {
        this.toggleCrossReferenceMode();
      }
    });
    const mergeModeButton = modeRow.createEl("button", {
      text: this.plugin.t("mergeIndexes")
    });
    mergeModeButton.addClass("concept-indexer-flex-fill");
    if (this.mergeIndexesMode) {
      mergeModeButton.addClass("mod-cta");
    }
    mergeModeButton.addEventListener("click", () => {
      if (!this.mergeIndexesMode) {
        this.toggleMergeIndexesMode();
      }
    });
    const settingsButton = modeRow.createEl("button", {
      attr: {
        "aria-label": this.plugin.t("settingsTitle")
      }
    });
    settingsButton.title = this.plugin.t("settingsTitle");
    settingsButton.addClass("concept-indexer-settings-button");
    (0, import_obsidian.setIcon)(settingsButton, "settings");
    settingsButton.addEventListener("click", () => {
      this.plugin.openSettings();
    });
    if (this.crossReferenceMode) {
      await this.renderCrossReferenceScope(container);
      this.renderCrossReferenceResults(container);
      return;
    }
    if (this.mergeIndexesMode) {
      await this.renderCrossReferenceScope(container, true);
      this.renderMergedIndexResults(container);
      return;
    }
    let conceptInput = this.concept;
    const conceptRow = container.createDiv();
    conceptRow.addClass("concept-indexer-concept-row");
    const input = conceptRow.createEl("input", {
      type: "text",
      placeholder: this.plugin.t("exampleConcept")
    });
    input.value = this.concept;
    input.addClass("concept-indexer-flex-input");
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
      const selected = this.getEditorSelection();
      if (!selected) {
        new import_obsidian.Notice(this.plugin.t("noSelection"));
        return;
      }
      this.concept = selected;
      this.groups = [];
      this.persistUiState();
      this.render().catch((error) => {
        console.error("Failed to render Concept Indexer view", error);
      });
    });
    const searchButton = conceptRow.createEl("button", {
      text: this.plugin.t("search")
    });
    searchButton.addClass("mod-cta");
    searchButton.disabled = this.isSearching || this.isProcessing;
    searchButton.addEventListener("click", () => {
      this.scopeCollapsed = true;
      this.persistUiState();
      void this.runSearchFromView(
        conceptInput
      );
    });
    if (this.isSearching) {
      const box = container.createDiv();
      box.addClass("concept-indexer-search-progress");
      this.searchProgressLabel = box.createSpan({
        text: `${this.searchPhase} ` + (this.searchTotal > 0 ? `${this.searchCurrent}/${this.searchTotal}` : "")
      });
      const searchProgress = box.createEl("progress");
      this.searchProgressBar = searchProgress;
      searchProgress.addClass("concept-indexer-progress-bar");
      this.updateSearchProgressDisplay();
    }
    const scopeHeader = container.createDiv();
    scopeHeader.addClass("concept-indexer-scope-header");
    scopeHeader.createEl("strong", {
      text: this.plugin.t("scope")
    });
    const scopeToggle = scopeHeader.createEl("button", {
      text: this.scopeCollapsed ? "\u25B8" : "\u25BE"
    });
    scopeToggle.addClass("concept-indexer-scope-toggle");
    scopeToggle.title = this.plugin.t("collapseExpandScope");
    scopeToggle.addEventListener("click", () => {
      this.scopeCollapsed = !this.scopeCollapsed;
      this.persistUiState();
      this.render().catch((error) => {
        console.error("Failed to render Concept Indexer view", error);
      });
    });
    if (!this.scopeCollapsed) {
      const allVaultRow = container.createDiv();
      allVaultRow.addClass("concept-indexer-all-vault-row");
      const allVaultCheckbox = allVaultRow.createEl("input", {
        type: "checkbox"
      });
      allVaultCheckbox.checked = this.scopeAll;
      allVaultCheckbox.addEventListener(
        "change",
        () => {
          this.scopeAll = allVaultCheckbox.checked;
          if (this.scopeAll) {
            this.selectedFolders.clear();
          }
          this.groups = [];
          this.persistUiState();
          this.render().catch((error) => {
            console.error("Failed to render Concept Indexer view", error);
          });
        }
      );
      allVaultRow.createSpan({
        text: this.plugin.t("allVault")
      });
      const folderTree = container.createDiv({
        cls: "concept-indexer-folder-tree"
      });
      this.renderFolderTree(
        folderTree,
        this.buildFolderTree()
      );
      if (!this.scopeAll && this.selectedFolders.size > 1) {
        const modeRow2 = container.createDiv();
        modeRow2.addClass("concept-indexer-processing-mode-row");
        modeRow2.createSpan({
          text: `${this.plugin.t("processing")}:`
        });
        const togetherLabel = modeRow2.createEl("label");
        const togetherRadio = togetherLabel.createEl("input", {
          type: "radio"
        });
        togetherRadio.name = "concept-indexer-mode";
        togetherRadio.checked = this.processingMode === "together";
        togetherRadio.addEventListener(
          "change",
          () => {
            if (togetherRadio.checked) {
              this.processingMode = "together";
              this.groups = [];
              this.persistUiState();
              this.render().catch((error) => {
                console.error("Failed to render Concept Indexer view", error);
              });
            }
          }
        );
        togetherLabel.appendText(
          ` ${this.plugin.t("together")}`
        );
        const separateLabel = modeRow2.createEl("label");
        const separateRadio = separateLabel.createEl("input", {
          type: "radio"
        });
        separateRadio.name = "concept-indexer-mode";
        separateRadio.checked = this.processingMode === "separate";
        separateRadio.addEventListener(
          "change",
          () => {
            if (separateRadio.checked) {
              this.processingMode = "separate";
              this.groups = [];
              this.persistUiState();
              this.render().catch((error) => {
                console.error("Failed to render Concept Indexer view", error);
              });
            }
          }
        );
        separateLabel.appendText(
          ` ${this.plugin.t("separate")}`
        );
      }
    }
    const optionsBlock = container.createDiv();
    const optionsHeader = optionsBlock.createEl("strong", {
      text: this.plugin.t("options")
    });
    optionsHeader.addClass("concept-indexer-options-heading");
    const optionsRow = optionsBlock.createDiv();
    optionsRow.addClass("concept-indexer-options-row");
    const addOption = (labelText, value, onChange) => {
      const label = optionsRow.createEl("label");
      const checkbox = label.createEl("input", {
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
    new import_obsidian.Setting(optionsBlock).setName(this.plugin.t("updateMode")).addDropdown((dropdown) => {
      dropdown.addOption(
        "expand",
        this.plugin.t("expandMode")
      ).addOption(
        "synchronize",
        this.plugin.t("synchronizeMode")
      ).setValue(this.masterUpdateMode).onChange((value) => {
        this.masterUpdateMode = value;
        this.persistUiState();
      });
    });
    container.insertBefore(optionsBlock, scopeHeader);
    if (this.isProcessing) {
      const box = container.createDiv();
      box.addClass("concept-indexer-processing-progress");
      this.processingProgressLabel = box.createSpan({
        text: `${this.progressPhase} ` + (this.progressTotal > 0 ? `${this.progressCurrent}/${this.progressTotal}` : "")
      });
      const processingProgress = box.createEl("progress");
      this.processingProgressBar = processingProgress;
      processingProgress.addClass("concept-indexer-progress-bar");
      this.processingProgressFile = box.createDiv();
      this.processingProgressFile.addClass("concept-indexer-progress-file");
      this.updateProcessingProgressDisplay();
    }
    if (this.groups.length > 0) {
      const topProcessRow = container.createDiv();
      topProcessRow.addClass("concept-indexer-top-process-row");
      const button = topProcessRow.createEl("button", {
        text: this.isProcessing ? this.plugin.t("processingButton") : this.plugin.t("process")
      });
      button.addClass("mod-cta");
      button.addClass("concept-indexer-full-width");
      button.disabled = this.isProcessing || this.isSearching;
      button.addEventListener(
        "click",
        () => {
          if (!this.isProcessing && !this.isSearching) {
            this.processConcept();
          }
        }
      );
    }
    if (this.groups.length > 0) {
      const accessRow = container.createDiv();
      accessRow.addClass("concept-indexer-access-row");
      const masterButton = accessRow.createEl("button", {
        text: this.plugin.t("openMaster")
      });
      masterButton.addClass("concept-indexer-flex-fill");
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
      const indexButton = accessRow.createEl("button", {
        text: this.plugin.t("openIndex")
      });
      indexButton.addClass("concept-indexer-flex-fill");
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
      const ready = container.createEl("p", {
        text: this.plugin.t("ready")
      });
      ready.addClass("concept-indexer-ready");
      return;
    }
    const totalNotes = new Set(
      this.groups.flatMap(
        (group) => group.results.map(
          (result) => result.file.path
        )
      )
    ).size;
    const totalOccurrences = this.groups.reduce(
      (sum, group) => sum + group.results.reduce(
        (groupSum, item) => groupSum + item.occurrences,
        0
      ),
      0
    );
    const resultHeader = container.createDiv();
    resultHeader.addClass("concept-indexer-result-header");
    resultHeader.createEl("strong", {
      text: this.concept
    });
    resultHeader.createEl("div", {
      text: `${totalNotes} ${this.plugin.t("notes")} \xB7 ${totalOccurrences} ${this.plugin.t("occurrences")}`
    }).addClass("concept-indexer-result-summary");
    for (const group of this.groups) {
      if (this.processingMode === "separate" && this.groups.length > 1) {
        const groupOccurrences = group.results.reduce(
          (sum, item) => sum + item.occurrences,
          0
        );
        const groupTitle = container.createEl("div", {
          text: `${group.name} \xB7 ${group.results.length} ${this.plugin.t("notes")} \xB7 ${groupOccurrences} ${this.plugin.t("occurrences")}`
        });
        groupTitle.addClass("concept-indexer-group-title");
      }
      if (group.results.length === 0) {
        const empty = container.createEl("p", {
          text: this.plugin.t("noMatches")
        });
        empty.addClass("concept-indexer-empty-results");
        continue;
      }
      const list = container.createEl("ul");
      list.addClass("concept-indexer-result-list");
      for (const result of group.results) {
        const item = list.createEl("li");
        item.addClass("concept-indexer-result-item");
        const link = item.createEl("a", {
          text: result.file.path,
          href: "#"
        });
        link.addEventListener(
          "click",
          (event) => {
            event.preventDefault();
            void this.app.workspace.getLeaf(false).openFile(
              result.file
            );
          }
        );
        item.appendText(
          ` \u2014 ${result.occurrences}`
        );
      }
    }
    const bottomProcessRow = container.createDiv();
    bottomProcessRow.addClass("concept-indexer-bottom-process-row");
    const bottomButton = bottomProcessRow.createEl(
      "button",
      {
        text: this.isProcessing ? this.plugin.t("processingButton") : this.plugin.t("process")
      }
    );
    bottomButton.addClass("mod-cta");
    bottomButton.addClass("concept-indexer-full-width");
    bottomButton.disabled = this.isProcessing || this.isSearching;
    bottomButton.addEventListener(
      "click",
      () => {
        if (!this.isProcessing && !this.isSearching) {
          this.processConcept();
        }
      }
    );
  }
};
var CleanupConfirmModal = class extends import_obsidian.Modal {
  constructor(plugin, preview, onConfirm) {
    super(plugin.app);
    this.plugin = plugin;
    this.preview = preview;
    this.onConfirm = onConfirm;
  }
  onOpen() {
    var _a, _b, _c, _d, _e;
    const { contentEl } = this;
    contentEl.createEl("h2", {
      text: this.plugin.t("confirmCleanup")
    });
    contentEl.createEl("p", {
      text: this.preview.masterPage
    });
    const counts = /* @__PURE__ */ new Map();
    for (const item of this.preview.items) {
      counts.set(
        item.category,
        ((_a = counts.get(item.category)) != null ? _a : 0) + 1
      );
    }
    const list = contentEl.createEl("ul");
    list.createEl("li", {
      text: `${this.plugin.t("remove")}: ${(_b = counts.get("remove")) != null ? _b : 0}`
    });
    list.createEl("li", {
      text: `${this.plugin.t("keepShared")}: ${(_c = counts.get("keepShared")) != null ? _c : 0}`
    });
    list.createEl("li", {
      text: `${this.plugin.t("keepProtected")}: ${(_d = counts.get("keepProtected")) != null ? _d : 0}`
    });
    list.createEl("li", {
      text: `${this.plugin.t("conflict")}: ${(_e = counts.get("conflict")) != null ? _e : 0}`
    });
    const buttons = contentEl.createDiv();
    buttons.addClass("concept-indexer-modal-buttons");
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
};
var ConceptIndexerSettingTab = class extends import_obsidian.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  display() {
    const { containerEl } = this;
    containerEl.empty();
    const logo = containerEl.createEl("img", {
      attr: {
        src: this.plugin.getLogoResourcePath(),
        alt: this.plugin.t("settingsTitle")
      }
    });
    logo.addClass("concept-indexer-settings-logo");
    const settings = this.plugin.getSettings();
    new import_obsidian.Setting(containerEl).setName(this.plugin.t("language")).setDesc(this.plugin.t("languageDesc")).addDropdown((dropdown) => {
      dropdown.addOption("en", "English").addOption("es", "Espa\xF1ol").addOption("fr", "Fran\xE7ais").addOption("de", "Deutsch").addOption("pt-BR", "Portugu\xEAs (Brasil)").addOption("pl", "Polski").addOption("ja", "\u65E5\u672C\u8A9E").addOption("zh-CN", "\u7B80\u4F53\u4E2D\u6587").setValue(settings.language).onChange(async (value) => {
        settings.language = value;
        await this.plugin.updateSettings(
          settings
        );
        this.display();
        this.plugin.refreshViews();
      });
    });
    new import_obsidian.Setting(containerEl).setName(this.plugin.t("masterFolder")).setDesc(
      this.plugin.t("masterFolderDesc")
    ).addText((text) => {
      text.setPlaceholder(
        DEFAULT_MASTER_FOLDER_NAME
      ).setValue(
        settings.masterFolder
      ).onChange(async (value) => {
        settings.masterFolder = value.trim() || DEFAULT_MASTER_FOLDER_NAME;
        await this.plugin.updateSettings(
          settings
        );
      });
    });
    new import_obsidian.Setting(containerEl).setName(this.plugin.t("indexFilename")).setDesc(
      this.plugin.t("indexFilenameDesc")
    ).addText((text) => {
      text.setPlaceholder(
        DEFAULT_GLOBAL_INDEX_FILE_NAME
      ).setValue(
        settings.globalIndexFileName
      ).onChange(async (value) => {
        settings.globalIndexFileName = value.trim() || DEFAULT_GLOBAL_INDEX_FILE_NAME;
        await this.plugin.updateSettings(
          settings
        );
      });
    });
    new import_obsidian.Setting(containerEl).setName(this.plugin.t("ignoredFolders")).setDesc(
      this.plugin.t("ignoredFoldersDesc")
    ).addTextArea((area) => {
      area.setPlaceholder(
        "Templates\nArchive\nExports"
      ).setValue(
        settings.ignoredFolders.join(
          "\n"
        )
      ).onChange(async (value) => {
        settings.ignoredFolders = value.split(/\r?\n/).map(
          (item) => item.trim()
        ).filter(Boolean);
        await this.plugin.updateSettings(
          settings
        );
      });
      area.inputEl.rows = 6;
    });
    new import_obsidian.Setting(containerEl).setName(this.plugin.t("blacklistedConcepts")).setDesc(
      this.plugin.t("blacklistedConceptsDesc")
    ).addTextArea((area) => {
      area.setPlaceholder(
        "Internal concept\nTemporary topic"
      ).setValue(
        settings.blacklistedConcepts.join(
          "\n"
        )
      ).onChange(async (value) => {
        settings.blacklistedConcepts = value.split(/\r?\n/).map((item) => item.trim()).filter(Boolean);
        await this.plugin.updateSettings(
          settings
        );
      });
      area.inputEl.rows = 6;
    });
    const maintenanceHeading = new import_obsidian.Setting(containerEl).setName(this.plugin.t("maintenance")).setHeading();
    maintenanceHeading.settingEl.addClass(
      "concept-indexer-settings-section-heading"
    );
    const analysisReport = containerEl.createDiv();
    analysisReport.addClass("concept-indexer-settings-report");
    new import_obsidian.Setting(containerEl).setName(this.plugin.t("changeAnalysis")).addButton((button) => {
      button.setButtonText(this.plugin.t("analyzeChanges")).setCta().onClick(async () => {
        analysisReport.empty();
        try {
          const analysis = await this.plugin.analyzeChanges();
          if (analysis.masters.length === 0) {
            analysisReport.createEl("p", {
              text: this.plugin.t("noChanges")
            });
            return;
          }
          for (const master of analysis.masters) {
            const section = analysisReport.createDiv();
            section.addClass("concept-indexer-analysis-section");
            section.createEl("strong", {
              text: `${master.path} \u2014 ${master.exists ? this.plugin.t("existing") : this.plugin.t("deleted")}`
            });
            const list = section.createEl("ul");
            list.addClass("concept-indexer-analysis-list");
            const addLine = (text) => {
              list.createEl("li", { text });
            };
            addLine(
              `${this.plugin.t("identifiers")}: ${master.identifiers}`
            );
            addLine(
              `${this.plugin.t("hashtags")}: ${master.hashtags}`
            );
            addLine(
              `${this.plugin.t("wikilinks")}: ${master.wikilinks}`
            );
            addLine(
              `${this.plugin.t("sharedReferences")}: ${master.sharedReferences}`
            );
            addLine(
              `${this.plugin.t("protectedElements")}: ${master.protectedElements}`
            );
            addLine(
              `${this.plugin.t("pluginCreatedElements")}: ${master.pluginCreatedElements}`
            );
          }
          if (analysis.sharedEntries.length > 0) {
            const heading = analysisReport.createEl("strong", {
              text: this.plugin.t("sharedReferences")
            });
            heading.addClass("concept-indexer-block-heading");
            const list = analysisReport.createEl("ul");
            for (const entry of analysis.sharedEntries) {
              list.createEl("li", {
                text: `${entry.type}: ${entry.content} \u2014 ` + entry.masterPages.join(", ")
              });
            }
          }
        } catch (error) {
          analysisReport.createEl("p", {
            text: `${this.plugin.t("analysisFailed")} ${error instanceof Error ? error.message : ""}`
          });
        }
      });
    });
    let cleanupSelect = null;
    const cleanupReport = containerEl.createDiv();
    cleanupReport.addClass("concept-indexer-settings-report");
    new import_obsidian.Setting(containerEl).setName(this.plugin.t("cleanupPreview")).addDropdown((dropdown) => {
      dropdown.addOption(
        "",
        this.plugin.t("selectMasterForCleanup")
      );
      cleanupSelect = dropdown.selectEl;
      cleanupSelect.disabled = true;
    }).addButton((button) => {
      button.setButtonText(this.plugin.t("previewCleanup")).onClick(async () => {
        var _a, _b, _c, _d;
        const masterPage = cleanupSelect == null ? void 0 : cleanupSelect.value;
        if (!masterPage) {
          cleanupReport.empty();
          cleanupReport.createEl("p", {
            text: this.plugin.t("selectMasterForCleanup")
          });
          return;
        }
        cleanupReport.empty();
        try {
          const preview = await this.plugin.previewCleanup(masterPage);
          const categoryLabels = {
            remove: this.plugin.t("remove"),
            keepShared: this.plugin.t("keepShared"),
            keepProtected: this.plugin.t("keepProtected"),
            conflict: this.plugin.t("conflict")
          };
          const typeLabels = {
            identifier: this.plugin.t("identifiers"),
            hashtag: this.plugin.t("hashtags"),
            wikilink: this.plugin.t("wikilinks")
          };
          const categoryCounts = /* @__PURE__ */ new Map();
          const typeCounts = /* @__PURE__ */ new Map();
          for (const item of preview.items) {
            categoryCounts.set(
              item.category,
              ((_a = categoryCounts.get(item.category)) != null ? _a : 0) + 1
            );
            typeCounts.set(
              item.type,
              ((_b = typeCounts.get(item.type)) != null ? _b : 0) + 1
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
          ]) {
            summary.createEl("li", {
              text: `${categoryLabels[category]}: ${(_c = categoryCounts.get(category)) != null ? _c : 0}`
            });
          }
          const typeSummary = cleanupReport.createEl("ul");
          for (const type of [
            "identifier",
            "hashtag",
            "wikilink"
          ]) {
            typeSummary.createEl("li", {
              text: `${typeLabels[type]}: ${(_d = typeCounts.get(type)) != null ? _d : 0}`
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
                text: `${conflict.document}: ${conflict.content}`
              });
            }
          }
        } catch (error) {
          cleanupReport.createEl("p", {
            text: `${this.plugin.t("analysisFailed")} ${error instanceof Error ? error.message : ""}`
          });
        }
      });
    });
    new import_obsidian.Setting(containerEl).setName(this.plugin.t("executeCleanup")).addButton((button) => {
      button.setButtonText(this.plugin.t("executeCleanup")).setWarning().onClick(async () => {
        const masterPage = cleanupSelect == null ? void 0 : cleanupSelect.value;
        if (!masterPage) {
          cleanupReport.empty();
          cleanupReport.createEl("p", {
            text: this.plugin.t("selectMasterForCleanup")
          });
          return;
        }
        try {
          const preview = await this.plugin.previewCleanup(masterPage);
          new CleanupConfirmModal(
            this.plugin,
            preview,
            () => {
              void this.plugin.executeCleanup(masterPage).catch((error) => {
                new import_obsidian.Notice(
                  `${this.plugin.t("analysisFailed")} ${error instanceof Error ? error.message : ""}`,
                  1e4
                );
              });
            }
          ).open();
        } catch (error) {
          cleanupReport.empty();
          cleanupReport.createEl("p", {
            text: `${this.plugin.t("analysisFailed")} ${error instanceof Error ? error.message : ""}`
          });
        }
      });
    });
    void this.plugin.getRegisteredChangeMasterPages().then((masterPages) => {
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
    }).catch((error) => {
      cleanupReport.createEl("p", {
        text: `${this.plugin.t("analysisFailed")} ${error instanceof Error ? error.message : ""}`
      });
    });
    const documentationHeading = new import_obsidian.Setting(containerEl).setName(this.plugin.t("documentation")).setHeading();
    documentationHeading.settingEl.addClass(
      "concept-indexer-settings-section-heading"
    );
    new import_obsidian.Setting(containerEl).setName(this.plugin.t("documentation")).addButton((button) => {
      button.setButtonText(this.plugin.t("openManual")).onClick(() => {
        const language = settings.language === "es" ? "es" : "en";
        const url = `https://corrosionlabs.github.io/documentation/concept-indexer-v2/?lang=${language}`;
        window.open(url, "_blank");
      });
    });
  }
};
var ConceptIndexerPlugin = class extends import_obsidian.Plugin {
  constructor() {
    super(...arguments);
    this.lastMarkdownView = null;
    this.data = structuredClone(
      DEFAULT_DATA
    );
  }
  async onload() {
    console.log("Concept Indexer loaded");
    await this.loadPluginData();
    this.registerPluginIcon();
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
      (leaf) => new ConceptIndexerView(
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
  async loadPluginData() {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    const loaded = await this.loadData();
    this.data = {
      ui: {
        ...DEFAULT_DATA.ui,
        ...(_a = loaded == null ? void 0 : loaded.ui) != null ? _a : {}
      },
      settings: {
        ...DEFAULT_DATA.settings,
        ...(_b = loaded == null ? void 0 : loaded.settings) != null ? _b : {},
        language: (_d = (_c = loaded == null ? void 0 : loaded.settings) == null ? void 0 : _c.language) != null ? _d : DEFAULT_DATA.settings.language,
        ignoredFolders: (_f = (_e = loaded == null ? void 0 : loaded.settings) == null ? void 0 : _e.ignoredFolders) != null ? _f : DEFAULT_DATA.settings.ignoredFolders,
        blacklistedConcepts: (_h = (_g = loaded == null ? void 0 : loaded.settings) == null ? void 0 : _g.blacklistedConcepts) != null ? _h : DEFAULT_DATA.settings.blacklistedConcepts
      }
    };
  }
  getUiState() {
    return {
      ...this.data.ui,
      selectedFolders: [
        ...this.data.ui.selectedFolders
      ]
    };
  }
  async updateUiState(state) {
    this.data.ui = {
      ...state,
      selectedFolders: [
        ...state.selectedFolders
      ]
    };
    await this.saveData(this.data);
  }
  t(key) {
    var _a, _b;
    const language = this.data.settings.language;
    return (_b = (_a = TRANSLATIONS[language]) == null ? void 0 : _a[key]) != null ? _b : TRANSLATIONS.en[key];
  }
  openSettings() {
    const setting = this.app.setting;
    if (!setting) {
      return;
    }
    setting.open();
    setting.openTabById(this.manifest.id);
  }
  getSettings() {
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
  getChangeLogPath() {
    return `${this.getMasterFolderName()}/changes.json`;
  }
  parseChangeLog(raw) {
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (_error) {
      throw new Error("The Concept Indexer change log is not valid JSON.");
    }
    if (!parsed || typeof parsed !== "object" || parsed.version !== 1 || !Array.isArray(parsed.entries)) {
      throw new Error("The Concept Indexer change log has an invalid format.");
    }
    const entries = parsed.entries;
    const validTypes = /* @__PURE__ */ new Set([
      "wikilink",
      "hashtag",
      "identifier"
    ]);
    for (const entry of entries) {
      if (!entry || typeof entry !== "object" || !validTypes.has(entry.type) || typeof entry.document !== "string" || typeof entry.content !== "string" || !Array.isArray(entry.masterPages) || !entry.masterPages.every(
        (masterPage) => typeof masterPage === "string"
      ) || typeof entry.created !== "boolean") {
        throw new Error("The Concept Indexer change log contains an invalid entry.");
      }
    }
    return {
      version: 1,
      entries: entries.map((entry) => {
        const validEntry = entry;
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
  async readChangeLog() {
    const path = this.getChangeLogPath();
    const file = this.app.vault.getAbstractFileByPath(path);
    if (!file) {
      return {
        version: 1,
        entries: []
      };
    }
    if (!(file instanceof import_obsidian.TFile)) {
      throw new Error("The Concept Indexer change log path is not a file.");
    }
    return this.parseChangeLog(
      await this.app.vault.read(file)
    );
  }
  async analyzeChanges() {
    const log = await this.readChangeLog();
    const masterPaths = /* @__PURE__ */ new Set();
    for (const entry of log.entries) {
      for (const masterPage of entry.masterPages) {
        masterPaths.add(masterPage);
      }
    }
    const masters = Array.from(masterPaths).sort((a, b) => a.localeCompare(b)).map((path) => ({
      path,
      exists: this.app.vault.getAbstractFileByPath(path) instanceof import_obsidian.TFile,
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
    const sharedEntries = [];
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
  async getRegisteredChangeMasterPages() {
    const log = await this.readChangeLog();
    const masterPaths = /* @__PURE__ */ new Set();
    for (const entry of log.entries) {
      for (const masterPage of entry.masterPages) {
        masterPaths.add(masterPage);
      }
    }
    return Array.from(masterPaths).sort(
      (a, b) => a.localeCompare(b)
    );
  }
  async previewCleanup(masterPage) {
    const storedLog = await this.readChangeLog();
    const log = {
      version: 1,
      entries: this.mergeChangeLogEntries(
        storedLog.entries,
        []
      )
    };
    const items = [];
    for (const entry of log.entries) {
      if (!entry.masterPages.includes(masterPage)) {
        continue;
      }
      const document = this.app.vault.getAbstractFileByPath(entry.document);
      let category;
      if (!(document instanceof import_obsidian.TFile)) {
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
  removeCleanupContent(text, entry) {
    var _a;
    if (entry.type === "wikilink") {
      const displayMatch = entry.content.match(
        /^\[\[[^|\]]+\|([^\]]+)\]\]$/
      );
      const replacement = (_a = displayMatch == null ? void 0 : displayMatch[1]) != null ? _a : "";
      const occurrences = text.split(entry.content).length - 1;
      return {
        text: occurrences > 0 ? text.split(entry.content).join(replacement) : text,
        removed: occurrences
      };
    }
    const escaped = this.escapeRegex(entry.content);
    const tokenRegex = new RegExp(
      `(^|\\s)${escaped}(?=\\s|$)`,
      "g"
    );
    let removed = 0;
    const updated = text.replace(tokenRegex, (_match, prefix) => {
      removed++;
      return prefix;
    });
    return { text: updated, removed };
  }
  async executeCleanup(masterPage) {
    var _a;
    const preview = await this.previewCleanup(masterPage);
    const removable = preview.items.filter(
      (item) => item.category === "remove"
    );
    const storedLog = await this.readChangeLog();
    const log = {
      version: 1,
      entries: this.mergeChangeLogEntries(
        storedLog.entries,
        []
      )
    };
    const byDocument = /* @__PURE__ */ new Map();
    for (const item of removable) {
      const items = (_a = byDocument.get(item.document)) != null ? _a : [];
      items.push(item);
      byDocument.set(item.document, items);
    }
    const modified = [];
    const detachedKeys = /* @__PURE__ */ new Set();
    const failures = [];
    for (const item of preview.items) {
      if (item.category === "keepShared" || item.category === "keepProtected") {
        detachedKeys.add(
          `${item.type}\0${item.document}\0${item.content}`
        );
      }
    }
    for (const [documentPath, items] of byDocument) {
      const file = this.app.vault.getAbstractFileByPath(
        documentPath
      );
      if (!(file instanceof import_obsidian.TFile)) {
        failures.push(documentPath);
        continue;
      }
      let original;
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
            `${item.type}\0${item.document}\0${item.content}`
          );
        }
      } catch (_error) {
        failures.push(documentPath);
      }
    }
    if (modified.length > 0 || detachedKeys.size > 0) {
      const updatedLog = {
        version: 1,
        entries: log.entries.flatMap((entry) => {
          const key = `${entry.type}\0${entry.document}\0${entry.content}`;
          if (!detachedKeys.has(key)) {
            return [entry];
          }
          const remainingMasters = entry.masterPages.filter(
            (path) => path !== masterPage
          );
          return remainingMasters.length > 0 ? [{ ...entry, masterPages: remainingMasters }] : [];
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
      new import_obsidian.Notice(
        `${this.t("cleanupPartial")}: ${failures.join(", ")}`,
        1e4
      );
      return;
    }
    if (modified.length === 0 && detachedKeys.size === 0) {
      new import_obsidian.Notice(this.t("cleanupNoRemovable"));
      return;
    }
    new import_obsidian.Notice(this.t("cleanupCompleted"), 8e3);
  }
  mergeChangeLogEntries(base, additional) {
    const merged = [];
    for (const entry of [...base, ...additional]) {
      const existing = merged.find(
        (candidate) => candidate.type === entry.type && candidate.document === entry.document && candidate.content === entry.content
      );
      if (existing) {
        existing.created = existing.created || entry.created;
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
  async writeChangeLog(log) {
    const path = this.getChangeLogPath();
    const folderPath = path.substring(0, path.lastIndexOf("/"));
    await this.ensureFolder(folderPath);
    const serialized = JSON.stringify(log, null, 2) + "\n";
    const existing = this.app.vault.getAbstractFileByPath(path);
    if (!(existing instanceof import_obsidian.TFile)) {
      if (existing) {
        throw new Error("The Concept Indexer change log path is not a file.");
      }
      await this.app.vault.create(path, serialized);
      return;
    }
    const backupPath = `${path}.bak`;
    const backup = this.app.vault.getAbstractFileByPath(backupPath);
    const existingContent = await this.app.vault.read(existing);
    if (backup instanceof import_obsidian.TFile) {
      await this.app.vault.modify(backup, existingContent);
    } else if (!backup) {
      await this.app.vault.create(backupPath, existingContent);
    } else {
      throw new Error("The Concept Indexer change log backup path is not a file.");
    }
    await this.app.vault.modify(existing, serialized);
  }
  async recordChangeEntries(changeLog, entries) {
    if (entries.length === 0) {
      return;
    }
    const latest = await this.readChangeLog();
    const merged = {
      version: 1,
      entries: this.mergeChangeLogEntries(
        latest.entries,
        [...changeLog.entries, ...entries]
      )
    };
    await this.writeChangeLog(merged);
    changeLog.entries = merged.entries;
  }
  async modifyDocumentWithChangeLog(file, original, updated, entries, changeLog) {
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
  getLogoResourcePath() {
    return "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiIHN0YW5kYWxvbmU9Im5vIj8+CjwhRE9DVFlQRSBzdmcgUFVCTElDICItLy9XM0MvL0RURCBTVkcgMS4xLy9FTiIgImh0dHA6Ly93d3cudzMub3JnL0dyYXBoaWNzL1NWRy8xLjEvRFREL3N2ZzExLmR0ZCI+Cjxzdmcgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgdmlld0JveD0iMCAwIDEwNzkgODciIHZlcnNpb249IjEuMSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4bWxuczp4bGluaz0iaHR0cDovL3d3dy53My5vcmcvMTk5OS94bGluayIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSIgeG1sbnM6YWZmaW5pdHk9Imh0dHBzOi8vd3d3LmFmZmluaXR5LnN0dWRpby8iIHN0eWxlPSJmaWxsLXJ1bGU6ZXZlbm9kZDtjbGlwLXJ1bGU6ZXZlbm9kZDtzdHJva2UtbGluZWpvaW46cm91bmQ7c3Ryb2tlLW1pdGVybGltaXQ6MjsiPgogICAgPGcgdHJhbnNmb3JtPSJtYXRyaXgoMSwwLDAsMSwtODg1LjA1MTE2OCwtODYzLjAxNDUxOSkiPgogICAgICAgIDxnIHRyYW5zZm9ybT0ibWF0cml4KDEsMCwwLDEsLTI0Ny42NDQ2ODQsMTguMzI1MDg3KSI+CiAgICAgICAgICAgIDxwYXRoIGQ9Ik0xMTM2Ljg0Niw4NDQuNjg5QzExMzcuNjE5LDg0NS4wMTUgMTEzOC41OTYsODQ1LjE3OCAxMTM5Ljc3Niw4NDUuMTc4QzExMzkuOTc5LDg0NS4xNzggMTE0MC43OTMsODQ1LjA5NiAxMTQyLjIxNyw4NDQuOTM0QzExNDIuODY4LDg0NS4wNTYgMTE0My4xOTQsODQ1LjIxOCAxMTQzLjE5NCw4NDUuNDIyQzExNDQuMzMzLDg0NS4yNTkgMTE0NS4wNjYsODQ1LjA5NiAxMTQ1LjM5MSw4NDQuOTM0TDExNDcuMSw4NDUuMTc4QzExNDcuNTA3LDg0NS4xNzggMTE0OC4xNTgsODQ1LjA3NiAxMTQ5LjA1Myw4NDQuODczQzExNDkuOTA4LDg0NS4wMzUgMTE1MC43MjIsODQ1LjExNyAxMTUxLjQ5NSw4NDUuMTE3QzExNTMuNTI5LDg0NS4xMTcgMTE1NC41NDYsODQ0Ljk3NCAxMTU0LjU0Niw4NDQuNjg5QzExNTUuMjc5LDg0NS4wOTYgMTE1Ni4wOTMsODQ1LjMgMTE1Ni45ODgsODQ1LjNMMTE1Ni45ODgsODQ0LjkzNEwxMTU3LjQ3Niw4NDUuM0wxMTU4LjIwOSw4NDUuM0MxMTU4LjM3MSw4NDUuMyAxMTU4LjQ1Myw4NDUuMTc4IDExNTguNDUzLDg0NC45MzRMMTE1OC45NDEsODQ1LjNMMTE2MC4xNjIsODQ1LjNDMTE2MC45NzUsODQ1LjMgMTE2MS4zODIsODQ1LjA5NiAxMTYxLjM4Miw4NDQuNjg5QzExNjEuOTExLDg0NS4wOTYgMTE2Mi40LDg0NS4zIDExNjIuODQ3LDg0NS4zTDExNjMuNTgsODQ1LjNDMTE2NC4zOTMsODQ1LjMgMTE2NC44LDg0NS4wOTYgMTE2NC44LDg0NC42ODlDMTE2Ni45MTYsODQ1LjEzNyAxMTY3Ljk3NCw4NDUuNDIyIDExNjcuOTc0LDg0NS41NDRDMTE2OC43ODgsODQ1LjEzNyAxMTY5LjE5NSw4NDQuODUyIDExNjkuMTk1LDg0NC42ODlMMTE2OS42ODMsODQ0LjkzNEwxMTcwLjQxNiw4NDQuOTM0QzExNzAuNTc4LDg0NC45MzQgMTE3MC42Niw4NDQuODUyIDExNzAuNjYsODQ0LjY4OUMxMTcxLjA2Nyw4NDQuNjg5IDExNzEuNzE4LDg0NS4zNCAxMTcyLjYxMyw4NDYuNjQzQzExNzIuMjg3LDg0Ny4xNzIgMTE3Mi4xMjUsODQ3LjU3OCAxMTcyLjEyNSw4NDcuODYzQzExNzIuMjg3LDg0OC4zNTIgMTE3Mi40NSw4NDguNTk2IDExNzIuNjEzLDg0OC41OTZDMTE3Mi4xMjUsODQ5LjQwOSAxMTcxLjg4LDg1MC4wNjEgMTE3MS44OCw4NTAuNTQ5QzExNzEuOTIxLDg1MS4yIDExNzIuMDg0LDg1MS41MjUgMTE3Mi4zNjksODUxLjUyNUMxMTcyLjA0Myw4NTIuMDU0IDExNzEuODgsODUyLjU0MyAxMTcxLjg4LDg1Mi45OUMxMTcxLjg4LDg1My44MDQgMTE3Mi4wNDMsODU0LjIxMSAxMTcyLjM2OSw4NTQuMjExQzExNzIuMDQzLDg1NC42OTkgMTE3MS44OCw4NTUuMjY5IDExNzEuODgsODU1LjkyQzExNzEuOTIxLDg1Ny4yMjIgMTE3Mi4wODQsODU3Ljg3MyAxMTcyLjM2OSw4NTcuODczTDExNzIuMTI1LDg1OC4zNjFMMTE3Mi4xMjUsODU5LjA5NEMxMTcyLjEyNSw4NTkuMjU2IDExNzIuMjA2LDg1OS4zMzggMTE3Mi4zNjksODU5LjMzOEwxMTcxLjg4LDg2MS4wNDdDMTE3Mi4zNjksODYxLjg2MSAxMTcyLjYxMyw4NjIuNjc0IDExNzIuNjEzLDg2My40ODhDMTE3Mi42MTMsODYzLjk3NyAxMTcyLjM2OSw4NjUuMTE2IDExNzEuODgsODY2LjkwNkwxMTcxLjg4LDg2Ny4xNUMxMTcxLjg4LDg2Ny4zMTMgMTE3MS45NjIsODY3LjM5NSAxMTcyLjEyNSw4NjcuMzk1QzExNzEuOTYyLDg2Ny43MiAxMTcxLjg4LDg2Ny45NjQgMTE3MS44OCw4NjguMTI3QzExNzIuMjQ3LDg2OS45MTcgMTE3Mi40OTEsODcwLjgxMiAxMTcyLjYxMyw4NzAuODEyTDExNzEuODgsODcyLjAzM0MxMTcyLjEyNSw4NzMuOTg2IDExNzIuMzY5LDg3NC45NjMgMTE3Mi42MTMsODc0Ljk2M0MxMTcyLjI4Nyw4NzUuNzc3IDExNzIuMTI1LDg3Ni40MjggMTE3Mi4xMjUsODc2LjkxNkMxMTcyLjEyNSw4NzYuOTk3IDExNzIuMjg3LDg3Ny44OTMgMTE3Mi42MTMsODc5LjYwMkMxMTcyLjI4Nyw4ODAuMTMxIDExNzIuMTI1LDg4MC41MzcgMTE3Mi4xMjUsODgwLjgyMkMxMTcyLjQ1LDg4MS4zNTEgMTE3Mi42MTMsODgxLjgzOSAxMTcyLjYxMyw4ODIuMjg3QzExNzIuMTI1LDg4My44MzMgMTE3MS44OCw4ODQuODEgMTE3MS44OCw4ODUuMjE3TDExNzIuMTI1LDg4NS4yMTdMMTE3MS44OCw4ODUuNzA1TDExNzEuODgsODg2LjE5M0MxMTcxLjkyMSw4ODcuMTI5IDExNzIuMTY1LDg4OC4wMjQgMTE3Mi42MTMsODg4Ljg3OUMxMTcyLjI4Nyw4ODkuNTMgMTE3Mi4xMjUsODkwLjQyNSAxMTcyLjEyNSw4OTEuNTY0TDExNzIuMTI1LDg5My41MThDMTE3Mi4xMjUsODkzLjY4IDExNzIuMjA2LDg5My43NjIgMTE3Mi4zNjksODkzLjc2MkwxMTcyLjEyNSw4OTQuMjVMMTE3Mi4xMjUsODk0LjQ5NEMxMTcyLjE2NSw4OTUuMzA4IDExNzIuMzI4LDg5NS43MTUgMTE3Mi42MTMsODk1LjcxNUwxMTcyLjM2OSw4OTYuMjAzTDExNzIuMzY5LDg5Ny45MTJDMTE3Mi4zNjksODk4LjA3NSAxMTcyLjQ1LDg5OC4xNTYgMTE3Mi42MTMsODk4LjE1NkwxMTcyLjEyNSw4OTkuMTMzTDExNzIuMzY5LDkwMC4zNTNDMTE3Mi4wNDMsOTAyLjc5NSAxMTcxLjg4LDkwNC41ODUgMTE3MS44OCw5MDUuNzI1TDExNzIuMTI1LDkwNS43MjVMMTE3MS44OCw5MDYuMjEzQzExNzIuMDAyLDkwNi44NjQgMTE3Mi4xNjUsOTA3LjE4OSAxMTcyLjM2OSw5MDcuMTg5QzExNzIuMDQzLDkwNy43MTggMTE3MS44OCw5MDguMjA3IDExNzEuODgsOTA4LjY1NEMxMTcyLjIwNiw5MDkuNDY4IDExNzIuNDUsOTA5Ljg3NSAxMTcyLjYxMyw5MDkuODc1QzExNzIuMjg3LDkxMC40MDQgMTE3Mi4xMjUsOTEwLjg5MiAxMTcyLjEyNSw5MTEuMzRMMTE3Mi4xMjUsOTEyLjgwNUMxMTcyLjEyNSw5MTIuOTY3IDExNzIuMjA2LDkxMy4wNDkgMTE3Mi4zNjksOTEzLjA0OUwxMTcyLjEyNSw5MTMuNTM3TDExNzIuMTI1LDkxNC43NThDMTE3Mi4xMjUsOTE0LjkyMSAxMTcyLjIwNiw5MTUuMDAyIDExNzIuMzY5LDkxNS4wMDJMMTE3Mi4xMjUsOTE1LjQ5QzExNzIuMjA2LDkxNy4yODEgMTE3Mi4zNjksOTE4LjE3NiAxMTcyLjYxMyw5MTguMTc2TDExNzIuMzY5LDkxOC42NjRMMTE3Mi4zNjksOTE5Ljg4NUMxMTcyLjM2OSw5MjAuMDQ4IDExNzIuNDUsOTIwLjEyOSAxMTcyLjYxMyw5MjAuMTI5QzExNzIuMjg3LDkyMC42NTggMTE3Mi4xMjUsOTIxLjA2NSAxMTcyLjEyNSw5MjEuMzVDMTE3Mi40NSw5MjEuODc5IDExNzIuNjEzLDkyMi4zNjcgMTE3Mi42MTMsOTIyLjgxNEMxMTcyLjYxMyw5MjMuMTQgMTE3Mi4zNjksOTIzLjcxIDExNzEuODgsOTI0LjUyM0MxMTcyLjA4NCw5MjUuNjYzIDExNzIuMzI4LDkyNi4yMzIgMTE3Mi42MTMsOTI2LjIzMkwxMTcxLjg4LDkyOC40M0MxMTcyLjAwMiw5MjkuMDgxIDExNzIuMTY1LDkyOS40MDYgMTE3Mi4zNjksOTI5LjQwNkMxMTcyLjM2OSw5MzAuMTc5IDExNzEuMzkyLDkzMC44MyAxMTY5LjQzOSw5MzEuMzU5TDExNjYuMDIxLDkzMC42MjdDMTE2NC43MTksOTMwLjc5IDExNjQuMDY4LDkzMS4wMzQgMTE2NC4wNjgsOTMxLjM1OUMxMTYzLjUzOSw5MzEuMDM0IDExNjMuMDUxLDkzMC44NzEgMTE2Mi42MDMsOTMwLjg3MUMxMTYyLjQ0LDkzMC44NzEgMTE2Mi4zNTksOTMwLjk1MiAxMTYyLjM1OSw5MzEuMTE1TDExNjEuMzgyLDkzMC42MjdDMTE2MC40MDYsOTMwLjc0OSAxMTU5LjkxOCw5MzAuOTEyIDExNTkuOTE4LDkzMS4xMTVMMTE1OS40MjksOTMwLjg3MUwxMTU5LjE4NSw5MzAuODcxQzExNTguMzcxLDkzMC45MTIgMTE1Ny45NjQsOTMxLjA3NSAxMTU3Ljk2NCw5MzEuMzU5QzExNTcuNDM1LDkzMS4wMzQgMTE1Ni45NDcsOTMwLjg3MSAxMTU2LjUsOTMwLjg3MUMxMTU2LjMzNyw5MzAuODcxIDExNTYuMjU1LDkzMC45NTIgMTE1Ni4yNTUsOTMxLjExNUMxMTU1LjQ0Miw5MzAuNzkgMTE1NC43OTEsOTMwLjYyNyAxMTU0LjMwMiw5MzAuNjI3TDExNTIuNzE1LDkzMC44NzFMMTE1MS45ODMsOTMwLjg3MUMxMTUxLjgyLDkzMC44NzEgMTE1MS43MzksOTMwLjk1MiAxMTUxLjczOSw5MzEuMTE1QzExNTEuNDU0LDkzMC45NTIgMTE1MC40NzcsOTMwLjc5IDExNDguODA5LDkzMC42MjdDMTE0Ny44MzMsOTMwLjg3MSAxMTQ3LjM0NCw5MzEuMTE1IDExNDcuMzQ0LDkzMS4zNTlMMTE0NS42MzUsOTMxLjExNUwxMTQzLjE5NCw5MzEuMTE1TDExNDIuNzA2LDkzMS4zNTlDMTE0Mi43MDYsOTMxLjIzNyAxMTQyLjQ2MSw5MzAuOTkzIDExNDEuOTczLDkzMC42MjdDMTE0MS41NjYsOTMwLjg3MSAxMTQwLjY3MSw5MzEuMTE1IDExMzkuMjg4LDkzMS4zNTlMMTEzOC4wNjcsOTMwLjYyN0wxMTM3LjgyMyw5MzAuNjI3QzExMzcuMTcyLDkzMC45NTIgMTEzNi44NDYsOTMxLjE5NyAxMTM2Ljg0Niw5MzEuMzU5QzExMzYuMzE3LDkzMS4wMzQgMTEzNS44MjksOTMwLjg3MSAxMTM1LjM4MSw5MzAuODcxTDExMzUuMzgxLDkzMS4xMTVMMTEzNC44OTMsOTMwLjg3MUwxMTM0LjE2MSw5MzAuODcxTDExMzMuNjcyLDkzMS4xMTVDMTEzMy4xODQsOTMwLjM4MyAxMTMyLjk0LDkyOS44MTMgMTEzMi45NCw5MjkuNDA2QzExMzMuMTAzLDkyNy4zNzIgMTEzMy4xODQsOTI2LjE1MSAxMTMzLjE4NCw5MjUuNzQ0QzExMzMuMTg0LDkyNC45MyAxMTMzLjAyMSw5MjQuNTIzIDExMzIuNjk2LDkyNC41MjNDMTEzMy4wMjEsOTIzLjg3MiAxMTMzLjE4NCw5MjMuMzAzIDExMzMuMTg0LDkyMi44MTRMMTEzMi45NCw5MjIuODE0TDExMzMuMTg0LDkyMi4zMjZDMTEzMy4xODQsOTIxLjc1NiAxMTMzLjEwMyw5MjEuMDI0IDExMzIuOTQsOTIwLjEyOUwxMTMzLjE4NCw5MTguNDJDMTEzMy4wMjEsOTE2Ljg3NCAxMTMyLjk0LDkxNS4zMjcgMTEzMi45NCw5MTMuNzgxTDExMzIuOTQsOTEzLjUzN0MxMTMyLjk0LDkxMy4zNzQgMTEzMi44NTksOTEzLjI5MyAxMTMyLjY5Niw5MTMuMjkzQzExMzMuMDIxLDkxMi43NjQgMTEzMy4xODQsOTEyLjM1NyAxMTMzLjE4NCw5MTIuMDcyQzExMzIuODU5LDkxMS41NDMgMTEzMi42OTYsOTExLjEzNiAxMTMyLjY5Niw5MTAuODUyTDExMzIuOTQsOTA3LjQzNEwxMTMyLjY5Niw5MDcuNDM0QzExMzMuMDIxLDkwNi45MDUgMTEzMy4xODQsOTA2LjQxNiAxMTMzLjE4NCw5MDUuOTY5TDExMzMuMTg0LDkwMy43NzFDMTEzMy4xODQsOTAyLjk1OCAxMTMzLjAyMSw5MDIuNTUxIDExMzIuNjk2LDkwMi41NTFMMTEzMi45NCw5MDIuMDYyQzExMzIuOTQsOTAxLjQ5MyAxMTMyLjg1OSw5MDAuNzYgMTEzMi42OTYsODk5Ljg2NUMxMTMzLjE4NCw4OTkuMDExIDExMzMuNDI4LDg5OC4xOTcgMTEzMy40MjgsODk3LjQyNEMxMTMzLjQyOCw4OTcuMjYxIDExMzMuMzQ3LDg5Ny4xOCAxMTMzLjE4NCw4OTcuMThMMTEzMy40MjgsODk2LjY5MUwxMTMzLjQyOCw4OTUuOTU5QzExMzMuMTAzLDg5NS4zMDggMTEzMi44NTksODk0Ljk4MiAxMTMyLjY5Niw4OTQuOTgyTDExMzIuOTQsODk0LjQ5NEwxMTMyLjk0LDg5My43NjJDMTEzMi45NCw4OTMuNTk5IDExMzIuODU5LDg5My41MTggMTEzMi42OTYsODkzLjUxOEMxMTMzLjE4NCw4OTIuNDYgMTEzMy40MjgsODkxLjcyNyAxMTMzLjQyOCw4OTEuMzJMMTEzMy40MjgsODkxLjA3NkMxMTMzLjEwMyw4OTAuNDI1IDExMzIuODU5LDg5MC4xIDExMzIuNjk2LDg5MC4xQzExMzMuMDIxLDg4OS41NzEgMTEzMy4xODQsODg5LjA4MiAxMTMzLjE4NCw4ODguNjM1TDExMzMuMTg0LDg4Ny42NThDMTEzMy4xODQsODg3LjA4OSAxMTMzLjEwMyw4ODYuMzU2IDExMzIuOTQsODg1LjQ2MUMxMTMzLjEwMyw4ODUuMjE3IDExMzMuMTg0LDg4NC43MjggMTEzMy4xODQsODgzLjk5NkwxMTMyLjk0LDg4My45OTZMMTEzMy4xODQsODgzLjUwOEwxMTMzLjE4NCw4ODMuMjY0QzExMzMuMTg0LDg4Mi4xMjQgMTEzMy4wMjEsODgxLjU1NSAxMTMyLjY5Niw4ODEuNTU1QzExMzMuMDIxLDg4MC43NDEgMTEzMy4yNjYsODgwLjMzNCAxMTMzLjQyOCw4ODAuMzM0TDExMzMuMTg0LDg3OS44NDZMMTEzMy4xODQsODc4LjEzN0MxMTMzLjE4NCw4NzcuOTc0IDExMzMuMDIxLDg3Ny4zMjMgMTEzMi42OTYsODc2LjE4NEMxMTMyLjgxOCw4NzUuMjA3IDExMzMuMDYyLDg3NC43MTkgMTEzMy40MjgsODc0LjcxOUMxMTMzLjEwMyw4NzMuOTA1IDExMzIuODU5LDg3My40OTggMTEzMi42OTYsODczLjQ5OEMxMTMzLjAyMSw4NzIuNjQ0IDExMzMuMTg0LDg3MS45OTIgMTEzMy4xODQsODcxLjU0NUMxMTMzLjAyMSw4NzEuMDU3IDExMzIuODU5LDg3MC44MTIgMTEzMi42OTYsODcwLjgxMkMxMTMzLjAyMSw4NzAuMjg0IDExMzMuMTg0LDg2OS44NzcgMTEzMy4xODQsODY5LjU5MkwxMTMyLjk0LDg2OC42MTVMMTEzMy4xODQsODY4LjEyN0wxMTMyLjY5Niw4NjYuOTA2QzExMzIuODE4LDg2Ni4yNTUgMTEzMi45ODEsODY1LjkzIDExMzMuMTg0LDg2NS45M0wxMTMyLjk0LDg2NC45NTNMMTEzMy4xODQsODYyLjUxMkMxMTMzLjAyMSw4NjIuMDIzIDExMzIuODU5LDg2MS43NzkgMTEzMi42OTYsODYxLjc3OUwxMTMyLjk0LDg1OC44NUwxMTMyLjk0LDg1NS42NzZDMTEzMi45NCw4NTUuMTA2IDExMzMuMDIxLDg1NC4zNzQgMTEzMy4xODQsODUzLjQ3OEMxMTMzLjA2Miw4NTIuODI3IDExMzIuODk5LDg1Mi41MDIgMTEzMi42OTYsODUyLjUwMkwxMTMzLjE4NCw4NTEuNTI1QzExMzIuODU5LDg1MC45OTYgMTEzMi42OTYsODUwLjUwOCAxMTMyLjY5Niw4NTAuMDYxTDExMzIuNjk2LDg0OS44MTZMMTEzMy4xODQsODQ4LjEwN0wxMTMyLjY5Niw4NDcuMTMxQzExMzIuOTQsODQ3LjEzMSAxMTMzLjQyOCw4NDYuMzk4IDExMzQuMTYxLDg0NC45MzRMMTEzNC42NDksODQ0LjkzNEwxMTM1Ljg3LDg0NS4xNzhDMTEzNi41MjEsODQ1LjA1NiAxMTM2Ljg0Niw4NDQuODkzIDExMzYuODQ2LDg0NC42ODlaIiBzdHlsZT0iZmlsbDpyZ2IoMTI4LDEyOCwxMjgpO2ZpbGwtcnVsZTpub256ZXJvOyIvPgogICAgICAgICAgICA8cGF0aCBkPSJNMTE3My4xNjIsODQ0LjY4OUMxMTczLjkzNSw4NDUuMDE1IDExNzQuOTEyLDg0NS4xNzggMTE3Ni4wOTIsODQ1LjE3OEMxMTc2LjI5NSw4NDUuMTc4IDExNzcuMTA5LDg0NS4wOTYgMTE3OC41MzMsODQ0LjkzNEMxMTc5LjE4NCw4NDUuMDU2IDExNzkuNTEsODQ1LjIxOCAxMTc5LjUxLDg0NS40MjJDMTE4MC42NDksODQ1LjI1OSAxMTgxLjM4Miw4NDUuMDk2IDExODEuNzA3LDg0NC45MzRMMTE4My40MTYsODQ1LjE3OEMxMTgzLjgyMyw4NDUuMTc4IDExODQuNDc0LDg0NS4wOTYgMTE4NS4zNjksODQ0LjkzNEMxMTg2LjIyNCw4NDUuMDk2IDExODcuMDM3LDg0NS4xNzggMTE4Ny44MTEsODQ1LjE3OEMxMTg5LjExMyw4NDUuMTc4IDExODkuNzY0LDg0NS4wMTUgMTE4OS43NjQsODQ0LjY4OUMxMTkwLjM3NCw4NDUuMDE1IDExOTEuMTA2LDg0NS4xNzggMTE5MS45NjEsODQ1LjE3OEwxMTkyLjQ0OSw4NDQuOTM0TDExOTIuOTM4LDg0NS4xNzhDMTE5My41ODksODQ1LjA1NiAxMTkzLjkxNCw4NDQuODkzIDExOTMuOTE0LDg0NC42ODlMMTE5NS4xMzUsODQ0LjkzNEwxMTk2LjExMSw4NDQuOTM0QzExOTYuOTI1LDg0NC45MzQgMTE5OC4xNDYsODQ1LjAxNSAxMTk5Ljc3Myw4NDUuMTc4TDExOTkuNzczLDg0NC45MzRMMTIwMC4yNjIsODQ1LjE3OEMxMjAxLjA3Niw4NDUuMTc4IDEyMDEuNDgyLDg0NS4wMTUgMTIwMS40ODIsODQ0LjY4OUMxMjAyLjQ1OSw4NDUuMDE1IDEyMDMuNjgsODQ1LjE3OCAxMjA1LjE0NSw4NDUuMTc4QzEyMDUuNjMzLDg0NS4wMTUgMTIwNS44NzcsODQ0Ljg1MiAxMjA1Ljg3Nyw4NDQuNjg5QzEyMDYuNDA2LDg0NS4wMTUgMTIwNi44OTQsODQ1LjE3OCAxMjA3LjM0Miw4NDUuMTc4TDEyMDcuNTg2LDg0NS4xNzhMMTIwOS4wNTEsODQ0LjkzNEMxMjA5LjMzNiw4NDUuMDk2IDEyMDkuNzQzLDg0NS4xNzggMTIxMC4yNzIsODQ1LjE3OEwxMjExLjI0OCw4NDQuNjg5QzEyMTIuNjMyLDg0NC44NTIgMTIxMy43NzEsODQ0LjkzNCAxMjE0LjY2Niw4NDQuOTM0QzEyMTQuODI5LDg0NC45MzQgMTIxNC45MSw4NDQuODUyIDEyMTQuOTEsODQ0LjY4OUMxMjE1LjU2MSw4NDUuMDE1IDEyMTYuNDU2LDg0NS4xNzggMTIxNy41OTYsODQ1LjE3OEwxMjE4LjU3Miw4NDUuMTc4QzEyMTguNzM1LDg0NS4xNzggMTIxOC44MTYsODQ1LjA5NiAxMjE4LjgxNiw4NDQuOTM0TDEyMTkuMzA1LDg0NS4xNzhMMTIyMS41MDIsODQ1LjE3OEMxMjIyLjMxNiw4NDUuMTc4IDEyMjIuNzIzLDg0NS4wMTUgMTIyMi43MjMsODQ0LjY4OUwxMjIzLjY5OSw4NDUuMTc4QzEyMjUuMDAxLDg0NS4wNTYgMTIyNS42NTIsODQ0Ljg5MyAxMjI1LjY1Miw4NDQuNjg5QzEyMjYuMzg1LDg0NS4wMTUgMTIyNy4xOTksODQ1LjE3OCAxMjI4LjA5NCw4NDUuMTc4TDEyMjguMDk0LDg0NC45MzRMMTIyOC41ODIsODQ1LjE3OEwxMjI5LjMxNSw4NDUuMTc4QzEyMjkuNDc3LDg0NS4xNzggMTIyOS41NTksODQ1LjA5NiAxMjI5LjU1OSw4NDQuOTM0TDEyMzAuMDQ3LDg0NS4xNzhMMTIzMS4yNjgsODQ1LjE3OEMxMjMyLjA4MSw4NDUuMTc4IDEyMzIuNDg4LDg0NS4wMTUgMTIzMi40ODgsODQ0LjY4OUMxMjMzLjAxNyw4NDUuMDE1IDEyMzMuNTA2LDg0NS4xNzggMTIzMy45NTMsODQ1LjE3OEwxMjM0LjY4Niw4NDUuMTc4QzEyMzUuNDk5LDg0NS4xNzggMTIzNS45MDYsODQ1LjAxNSAxMjM1LjkwNiw4NDQuNjg5QzEyMzguMDIyLDg0NS4wNTYgMTIzOS4wOCw4NDUuMyAxMjM5LjA4LDg0NS40MjJDMTIzOS44OTQsODQ1LjA5NiAxMjQwLjMwMSw4NDQuODUyIDEyNDAuMzAxLDg0NC42ODlMMTI0MC43ODksODQ0LjkzNEwxMjQxLjUyMiw4NDQuOTM0QzEyNDEuNjg0LDg0NC45MzQgMTI0MS43NjYsODQ0Ljg1MiAxMjQxLjc2Niw4NDQuNjg5QzEyNDIuMTczLDg0NC42ODkgMTI0Mi44MjQsODQ1LjM0IDEyNDMuNzE5LDg0Ni42NDNDMTI0My4zOTMsODQ3LjE3MiAxMjQzLjIzMSw4NDcuNTc4IDEyNDMuMjMxLDg0Ny44NjNDMTI0My4zOTMsODQ4LjM1MiAxMjQzLjU1Niw4NDguNTk2IDEyNDMuNzE5LDg0OC41OTZDMTI0My4yMzEsODQ5LjQwOSAxMjQyLjk4Niw4NTAuMDYxIDEyNDIuOTg2LDg1MC41NDlDMTI0My4wMjcsODUxLjIgMTI0My4xOSw4NTEuNTI1IDEyNDMuNDc1LDg1MS41MjVDMTI0My4xNDksODUyLjA1NCAxMjQyLjk4Niw4NTIuNTQzIDEyNDIuOTg2LDg1Mi45OUMxMjQyLjk4Niw4NTMuODA0IDEyNDMuMTQ5LDg1NC4yMTEgMTI0My40NzUsODU0LjIxMUMxMjQzLjE0OSw4NTQuNjk5IDEyNDIuOTg2LDg1NS4yNjkgMTI0Mi45ODYsODU1LjkyQzEyNDMuMDI3LDg1Ny4yMjIgMTI0My4xOSw4NTcuODczIDEyNDMuNDc1LDg1Ny44NzNMMTI0My4yMzEsODU4LjM2MUwxMjQzLjIzMSw4NTkuMDk0QzEyNDMuMjMxLDg1OS4yNTYgMTI0My4zMTIsODU5LjMzOCAxMjQzLjQ3NSw4NTkuMzM4TDEyNDIuOTg2LDg2MS4wNDdDMTI0My40NzUsODYxLjg2MSAxMjQzLjcxOSw4NjIuNjc0IDEyNDMuNzE5LDg2My40ODhDMTI0My43MTksODYzLjk3NyAxMjQzLjQ3NSw4NjUuMTE2IDEyNDIuOTg2LDg2Ni45MDZMMTI0Mi45ODYsODY3LjE1QzEyNDIuOTg2LDg2Ny4zMTMgMTI0My4wNjgsODY3LjM5NSAxMjQzLjIzMSw4NjcuMzk1QzEyNDMuMDY4LDg2Ny43MiAxMjQyLjk4Niw4NjcuOTY0IDEyNDIuOTg2LDg2OC4xMjdDMTI0My4zNTMsODY5LjkxNyAxMjQzLjU5Nyw4NzAuODEyIDEyNDMuNzE5LDg3MC44MTJMMTI0Mi45ODYsODcyLjAzM0MxMjQzLjIzMSw4NzMuOTg2IDEyNDMuNDc1LDg3NC45NjMgMTI0My43MTksODc0Ljk2M0MxMjQzLjM5Myw4NzUuNzc3IDEyNDMuMjMxLDg3Ni40MjggMTI0My4yMzEsODc2LjkxNkMxMjQzLjIzMSw4NzYuOTk3IDEyNDMuMzkzLDg3Ny44OTMgMTI0My43MTksODc5LjYwMkMxMjQzLjM5Myw4ODAuMTMxIDEyNDMuMjMxLDg4MC41MzcgMTI0My4yMzEsODgwLjgyMkMxMjQzLjU1Niw4ODEuMzUxIDEyNDMuNzE5LDg4MS44MzkgMTI0My43MTksODgyLjI4N0MxMjQzLjIzMSw4ODMuODMzIDEyNDIuOTg2LDg4NC44MSAxMjQyLjk4Niw4ODUuMjE3TDEyNDMuMjMxLDg4NS4yMTdMMTI0Mi45ODYsODg1LjcwNUwxMjQyLjk4Niw4ODYuMTkzQzEyNDMuMDI3LDg4Ny4xMjkgMTI0My4yNzEsODg4LjAyNCAxMjQzLjcxOSw4ODguODc5QzEyNDMuMzkzLDg4OS41MyAxMjQzLjIzMSw4OTAuNDI1IDEyNDMuMjMxLDg5MS41NjRMMTI0My4yMzEsODkzLjUxOEMxMjQzLjIzMSw4OTMuNjggMTI0My4zMTIsODkzLjc2MiAxMjQzLjQ3NSw4OTMuNzYyTDEyNDMuMjMxLDg5NC4yNUwxMjQzLjIzMSw4OTQuNDk0QzEyNDMuMjcxLDg5NS4zMDggMTI0My40MzQsODk1LjcxNSAxMjQzLjcxOSw4OTUuNzE1TDEyNDMuNDc1LDg5Ni4yMDNMMTI0My40NzUsODk3LjkxMkMxMjQzLjQ3NSw4OTguMDc1IDEyNDMuNTU2LDg5OC4xNTYgMTI0My43MTksODk4LjE1NkwxMjQzLjIzMSw4OTkuMTMzTDEyNDMuNDc1LDkwMC4zNTNDMTI0My4xNDksOTAyLjc5NSAxMjQyLjk4Niw5MDQuNTg1IDEyNDIuOTg2LDkwNS43MjVMMTI0My4yMzEsOTA1LjcyNUwxMjQyLjk4Niw5MDYuMjEzQzEyNDMuMTA4LDkwNi44NjQgMTI0My4yNzEsOTA3LjE4OSAxMjQzLjQ3NSw5MDcuMTg5QzEyNDMuMTQ5LDkwNy43MTggMTI0Mi45ODYsOTA4LjIwNyAxMjQyLjk4Niw5MDguNjU0QzEyNDMuMzEyLDkwOS40NjggMTI0My41NTYsOTA5Ljg3NSAxMjQzLjcxOSw5MDkuODc1QzEyNDMuMzkzLDkxMC40MDQgMTI0My4yMzEsOTEwLjg5MiAxMjQzLjIzMSw5MTEuMzRMMTI0My4yMzEsOTEyLjgwNUMxMjQzLjIzMSw5MTIuOTY3IDEyNDMuMzEyLDkxMy4wNDkgMTI0My40NzUsOTEzLjA0OUwxMjQzLjIzMSw5MTMuNTM3TDEyNDMuMjMxLDkxNC43NThDMTI0My4yMzEsOTE0LjkyMSAxMjQzLjMxMiw5MTUuMDAyIDEyNDMuNDc1LDkxNS4wMDJMMTI0My4yMzEsOTE1LjQ5QzEyNDMuMzEyLDkxNy4yODEgMTI0My40NzUsOTE4LjE3NiAxMjQzLjcxOSw5MTguMTc2TDEyNDMuNDc1LDkxOC42NjRMMTI0My40NzUsOTE5Ljg4NUMxMjQzLjQ3NSw5MjAuMDQ4IDEyNDMuNTU2LDkyMC4xMjkgMTI0My43MTksOTIwLjEyOUMxMjQzLjM5Myw5MjAuNjU4IDEyNDMuMjMxLDkyMS4wNjUgMTI0My4yMzEsOTIxLjM1QzEyNDMuNTU2LDkyMS44NzkgMTI0My43MTksOTIyLjM2NyAxMjQzLjcxOSw5MjIuODE0QzEyNDMuNzE5LDkyMy4xNCAxMjQzLjQ3NSw5MjMuNzEgMTI0Mi45ODYsOTI0LjUyM0MxMjQzLjE5LDkyNS42NjMgMTI0My40MzQsOTI2LjIzMiAxMjQzLjcxOSw5MjYuMjMyTDEyNDIuOTg2LDkyOC40M0MxMjQzLjEwOCw5MjkuMDgxIDEyNDMuMjcxLDkyOS40MDYgMTI0My40NzUsOTI5LjQwNkMxMjQzLjQ3NSw5MzAuMTc5IDEyNDIuNDk4LDkzMC44MyAxMjQwLjU0NSw5MzEuMzU5TDEyMzcuMTI3LDkzMC42MjdDMTIzNS44MjUsOTMwLjc5IDEyMzUuMTc0LDkzMS4wMzQgMTIzNS4xNzQsOTMxLjM1OUMxMjM0LjY0NSw5MzEuMDM0IDEyMzQuMTU3LDkzMC44NzEgMTIzMy43MDksOTMwLjg3MUMxMjMzLjU0Niw5MzAuODcxIDEyMzMuNDY1LDkzMC45NTIgMTIzMy40NjUsOTMxLjExNUwxMjMyLjQ4OCw5MzAuNjI3QzEyMzEuNTEyLDkzMC43NDkgMTIzMS4wMjMsOTMwLjkxMiAxMjMxLjAyMyw5MzEuMTE1TDEyMzAuNTM1LDkzMC44NzFMMTIzMC4yOTEsOTMwLjg3MUMxMjI5LjQ3Nyw5MzAuOTEyIDEyMjkuMDcsOTMxLjA3NSAxMjI5LjA3LDkzMS4zNTlDMTIyOC41NDEsOTMxLjAzNCAxMjI4LjA1Myw5MzAuODcxIDEyMjcuNjA2LDkzMC44NzFDMTIyNy40NDMsOTMwLjg3MSAxMjI3LjM2MSw5MzAuOTUyIDEyMjcuMzYxLDkzMS4xMTVDMTIyNi41NDgsOTMwLjc5IDEyMjUuODk3LDkzMC42MjcgMTIyNS40MDgsOTMwLjYyN0wxMjI0LjQzMiw5MzEuMTE1TDEyMjIuMjM0LDkzMC44NzFMMTIyMS4wMTQsOTMxLjExNUwxMjE5LjU0OSw5MzAuODcxQzEyMTkuMDYxLDkzMS4wMzQgMTIxOC44MTYsOTMxLjE5NyAxMjE4LjgxNiw5MzEuMzU5TDEyMTguMzI4LDkzMS4xMTVMMTIxNi4xMzEsOTMxLjExNUMxMjE1Ljk2OCw5MzEuMTE1IDEyMTUuODg3LDkzMS4xOTcgMTIxNS44ODcsOTMxLjM1OUMxMjE1LjM1OCw5MzEuMDM0IDEyMTQuODcsOTMwLjg3MSAxMjE0LjQyMiw5MzAuODcxTDEyMTQuMTc4LDkzMC44NzFDMTIxNC4wMTUsOTMwLjg3MSAxMjEzLjkzNCw5MzAuOTUyIDEyMTMuOTM0LDkzMS4xMTVMMTIxMy40NDUsOTMwLjg3MUMxMjEyLjkxNiw5MzAuODcxIDEyMTIuNTA5LDkzMC45NTIgMTIxMi4yMjUsOTMxLjExNUwxMjEwLjc2LDkzMC44NzFMMTIwOS4yOTUsOTMwLjg3MUMxMjA4LjkyOSw5MzAuODcxIDEyMDguNjAzLDkzMC45NTIgMTIwOC4zMTgsOTMxLjExNUMxMjA4LjAzNCw5MzAuOTUyIDEyMDcuNzA4LDkzMC44NzEgMTIwNy4zNDIsOTMwLjg3MUwxMjA2LjEyMSw5MzAuODcxQzEyMDUuOTU4LDkzMC44NzEgMTIwNS44NzcsOTMwLjk1MiAxMjA1Ljg3Nyw5MzEuMTE1QzEyMDUuNTUxLDkzMC45NTIgMTIwNS4zMDcsOTMwLjg3MSAxMjA1LjE0NSw5MzAuODcxQzEyMDQuNjE2LDkzMC44NzEgMTIwMy4yMzIsOTMwLjc5IDEyMDAuOTk0LDkzMC42MjdMMTIwMC45OTQsOTMwLjg3MUwxMjAwLjUwNiw5MzAuNjI3QzExOTkuNDA3LDkzMC43OSAxMTk4LjgzOCw5MzEuMDM0IDExOTguNzk3LDkzMS4zNTlDMTE5OC4yNjgsOTMxLjAzNCAxMTk3Ljc4LDkzMC44NzEgMTE5Ny4zMzIsOTMwLjg3MUwxMTk1LjEzNSw5MzAuODcxQzExOTQuOTcyLDkzMC44NzEgMTE5NC44OTEsOTMwLjk1MiAxMTk0Ljg5MSw5MzEuMTE1QzExOTQuNTY1LDkzMC45NTIgMTE5My44MzMsOTMwLjc5IDExOTIuNjkzLDkzMC42MjdDMTE5MS4yNjksOTMwLjc5IDExOTAuMDQ5LDkzMC44NzEgMTE4OS4wMzEsOTMwLjg3MUwxMTg4LjI5OSw5MzAuODcxQzExODguMTM2LDkzMC44NzEgMTE4OC4wNTUsOTMwLjk1MiAxMTg4LjA1NSw5MzEuMTE1QzExODcuNzcsOTMwLjk1MiAxMTg2Ljc5Myw5MzAuNzkgMTE4NS4xMjUsOTMwLjYyN0MxMTg0LjE0OCw5MzAuODcxIDExODMuNjYsOTMxLjExNSAxMTgzLjY2LDkzMS4zNTlMMTE4MS45NTEsOTMxLjExNUwxMTc5LjUxLDkzMS4xMTVMMTE3OS4wMjIsOTMxLjM1OUMxMTc5LjAyMiw5MzEuMjM3IDExNzguNzc3LDkzMC45OTMgMTE3OC4yODksOTMwLjYyN0MxMTc3Ljg4Miw5MzAuODcxIDExNzYuOTg3LDkzMS4xMTUgMTE3NS42MDQsOTMxLjM1OUwxMTc0LjM4Myw5MzAuNjI3TDExNzQuMTM5LDkzMC42MjdDMTE3My40ODgsOTMwLjk1MiAxMTczLjE2Miw5MzEuMTk3IDExNzMuMTYyLDkzMS4zNTlDMTE3Mi42MzMsOTMxLjAzNCAxMTcyLjE0NSw5MzAuODcxIDExNzEuNjk3LDkzMC44NzFMMTE3MS42OTcsOTMxLjExNUwxMTcxLjIwOSw5MzAuODcxTDExNzAuNDc3LDkzMC44NzFMMTE2OS45ODgsOTMxLjExNUMxMTY5LjUsOTMwLjM4MyAxMTY5LjI1Niw5MjkuODEzIDExNjkuMjU2LDkyOS40MDZDMTE2OS40MTksOTI3LjM3MiAxMTY5LjUsOTI2LjE1MSAxMTY5LjUsOTI1Ljc0NEMxMTY5LjUsOTI0LjkzIDExNjkuMzM3LDkyNC41MjMgMTE2OS4wMTIsOTI0LjUyM0MxMTY5LjMzNyw5MjMuODcyIDExNjkuNSw5MjMuMzAzIDExNjkuNSw5MjIuODE0TDExNjkuMjU2LDkyMi44MTRMMTE2OS41LDkyMi4zMjZDMTE2OS41LDkyMS43NTYgMTE2OS40MTksOTIxLjAyNCAxMTY5LjI1Niw5MjAuMTI5TDExNjkuNSw5MTguNDJDMTE2OS4zMzcsOTE2Ljg3NCAxMTY5LjI1Niw5MTUuMzI3IDExNjkuMjU2LDkxMy43ODFMMTE2OS4yNTYsOTEzLjUzN0MxMTY5LjI1Niw5MTMuMzc0IDExNjkuMTc1LDkxMy4yOTMgMTE2OS4wMTIsOTEzLjI5M0MxMTY5LjMzNyw5MTIuNzY0IDExNjkuNSw5MTIuMzU3IDExNjkuNSw5MTIuMDcyQzExNjkuMTc1LDkxMS41NDMgMTE2OS4wMTIsOTExLjEzNiAxMTY5LjAxMiw5MTAuODUyTDExNjkuMjU2LDkwNy40MzRMMTE2OS4wMTIsOTA3LjQzNEMxMTY5LjMzNyw5MDYuOTA1IDExNjkuNSw5MDYuNDE2IDExNjkuNSw5MDUuOTY5TDExNjkuNSw5MDMuNzcxQzExNjkuNSw5MDIuOTU4IDExNjkuMzM3LDkwMi41NTEgMTE2OS4wMTIsOTAyLjU1MUwxMTY5LjI1Niw5MDIuMDYyQzExNjkuMjU2LDkwMS40OTMgMTE2OS4xNzUsOTAwLjc2IDExNjkuMDEyLDg5OS44NjVDMTE2OS41LDg5OS4wMTEgMTE2OS43NDQsODk4LjE5NyAxMTY5Ljc0NCw4OTcuNDI0QzExNjkuNzQ0LDg5Ny4yNjEgMTE2OS42NjMsODk3LjE4IDExNjkuNSw4OTcuMThMMTE2OS43NDQsODk2LjY5MUwxMTY5Ljc0NCw4OTUuOTU5QzExNjkuNDE5LDg5NS4zMDggMTE2OS4xNzUsODk0Ljk4MiAxMTY5LjAxMiw4OTQuOTgyTDExNjkuMjU2LDg5NC40OTRMMTE2OS4yNTYsODkzLjc2MkMxMTY5LjI1Niw4OTMuNTk5IDExNjkuMTc1LDg5My41MTggMTE2OS4wMTIsODkzLjUxOEMxMTY5LjUsODkyLjQ2IDExNjkuNzQ0LDg5MS43MjcgMTE2OS43NDQsODkxLjMyTDExNjkuNzQ0LDg5MS4wNzZDMTE2OS40MTksODkwLjQyNSAxMTY5LjE3NSw4OTAuMSAxMTY5LjAxMiw4OTAuMUMxMTY5LjMzNyw4ODkuNTcxIDExNjkuNSw4ODkuMDgyIDExNjkuNSw4ODguNjM1TDExNjkuNSw4ODcuNjU4QzExNjkuNSw4ODcuMDg5IDExNjkuNDE5LDg4Ni4zNTYgMTE2OS4yNTYsODg1LjQ2MUMxMTY5LjQxOSw4ODUuMjE3IDExNjkuNSw4ODQuNzI4IDExNjkuNSw4ODMuOTk2TDExNjkuMjU2LDg4My45OTZMMTE2OS41LDg4My41MDhMMTE2OS41LDg4My4yNjRDMTE2OS41LDg4Mi4xMjQgMTE2OS4zMzcsODgxLjU1NSAxMTY5LjAxMiw4ODEuNTU1QzExNjkuMzM3LDg4MC43NDEgMTE2OS41ODEsODgwLjMzNCAxMTY5Ljc0NCw4ODAuMzM0TDExNjkuNSw4NzkuODQ2TDExNjkuNSw4NzguMTM3QzExNjkuNSw4NzcuOTc0IDExNjkuMzM3LDg3Ny4zMjMgMTE2OS4wMTIsODc2LjE4NEMxMTY5LjEzNCw4NzUuMjA3IDExNjkuMzc4LDg3NC43MTkgMTE2OS43NDQsODc0LjcxOUMxMTY5LjQxOSw4NzMuOTA1IDExNjkuMTc1LDg3My40OTggMTE2OS4wMTIsODczLjQ5OEMxMTY5LjMzNyw4NzIuNjQ0IDExNjkuNSw4NzEuOTkyIDExNjkuNSw4NzEuNTQ1QzExNjkuMzM3LDg3MS4wNTcgMTE2OS4xNzUsODcwLjgxMiAxMTY5LjAxMiw4NzAuODEyQzExNjkuMzM3LDg3MC4yODQgMTE2OS41LDg2OS44NzcgMTE2OS41LDg2OS41OTJMMTE2OS4yNTYsODY4LjYxNUwxMTY5LjUsODY4LjEyN0wxMTY5LjAxMiw4NjYuOTA2QzExNjkuMTM0LDg2Ni4yNTUgMTE2OS4yOTcsODY1LjkzIDExNjkuNSw4NjUuOTNMMTE2OS4yNTYsODY0Ljk1M0wxMTY5LjUsODYyLjUxMkMxMTY5LjMzNyw4NjIuMDIzIDExNjkuMTc1LDg2MS43NzkgMTE2OS4wMTIsODYxLjc3OUwxMTY5LjI1Niw4NTguODVMMTE2OS4yNTYsODU1LjY3NkMxMTY5LjI1Niw4NTUuMTA2IDExNjkuMzM3LDg1NC4zNzQgMTE2OS41LDg1My40NzhDMTE2OS4zNzgsODUyLjgyNyAxMTY5LjIxNSw4NTIuNTAyIDExNjkuMDEyLDg1Mi41MDJMMTE2OS41LDg1MS41MjVDMTE2OS4xNzUsODUwLjk5NiAxMTY5LjAxMiw4NTAuNTA4IDExNjkuMDEyLDg1MC4wNjFMMTE2OS4wMTIsODQ5LjgxNkwxMTY5LjUsODQ4LjEwN0wxMTY5LjAxMiw4NDcuMTMxQzExNjkuMjU2LDg0Ny4xMzEgMTE2OS43NDQsODQ2LjM5OCAxMTcwLjQ3Nyw4NDQuOTM0TDExNzAuOTY1LDg0NC45MzRMMTE3Mi4xODYsODQ1LjE3OEMxMTcyLjgzNyw4NDUuMDU2IDExNzMuMTYyLDg0NC44OTMgMTE3My4xNjIsODQ0LjY4OVpNMTE5OC4zMDksODUyLjAxNEwxMTk2Ljg0NCw4NTEuNzdDMTE5Ni4zMTUsODUyLjQyMSAxMTk0LjI4LDg1My4yMzQgMTE5MC43NCw4NTQuMjExQzExOTAuNzQsODU0LjQxNCAxMTkwLjE3MSw4NTQuODIxIDExODkuMDMxLDg1NS40MzJMMTE4Ny41NjYsODU1LjE4N0MxMTg2Ljc5Myw4NTcuMDE5IDExODQuODQsODU4Ljg5IDExODEuNzA3LDg2MC44MDNDMTE4MS43MDcsODYxLjk0MiAxMTgxLjM4Miw4NjIuNTEyIDExODAuNzMxLDg2Mi41MTJDMTE4MC4xMiw4NjIuNTEyIDExNzkuNzEzLDg2My44OTUgMTE3OS41MSw4NjYuNjYyQzExNzguOTQsODY2LjY2MiAxMTc4LjQ1Miw4NjcuNjM5IDExNzguMDQ1LDg2OS41OTJMMTE3Ny44MDEsODY5LjU5MkwxMTc4LjA0NSw4NzIuNTIxTDExNzguMDQ1LDg3My40OThDMTE3OC4wNDUsODc0LjM1MyAxMTc3Ljg4Miw4NzYuMDYyIDExNzcuNTU3LDg3OC42MjVDMTE3Ny44ODIsODc4LjY2NiAxMTc4LjA0NSw4NzguODI4IDExNzguMDQ1LDg3OS4xMTNMMTE3OC4wNDUsODgxLjMxMUMxMTc4LjA0NSw4ODIuMTY1IDExNzcuOTY0LDg4My41NDggMTE3Ny44MDEsODg1LjQ2MUwxMTc4LjI4OSw4ODUuNzA1TDExNzguMDQ1LDg4Ny40MTRMMTE3OC4wNDUsODg3LjkwMkMxMTc4LjA0NSw4ODguMDY1IDExNzguMTI2LDg4OC4xNDYgMTE3OC4yODksODg4LjE0NkwxMTc4LjA0NSw4ODguNjM1TDExNzguMDQ1LDg5MC4xTDExNzguMjg5LDg5MS4zMkMxMTc3Ljk2NCw4OTEuMzYxIDExNzcuODAxLDg5MS41MjQgMTE3Ny44MDEsODkxLjgwOUMxMTc3LjgwMSw4OTIuMzc4IDExNzcuODgyLDg5My4xMTEgMTE3OC4wNDUsODk0LjAwNkMxMTc3Ljg4Miw4OTUuMDY0IDExNzcuODAxLDg5Ni4xMjIgMTE3Ny44MDEsODk3LjE4QzExNzguMTI2LDg5OC4yMzggMTE3OC4yODksODk4Ljk3IDExNzguMjg5LDg5OS4zNzdMMTE3OC4yODksOTAwLjEwOUMxMTc4LjI4OSw5MDEuMTY3IDExNzguMjA4LDkwMi4yMjUgMTE3OC4wNDUsOTAzLjI4M0wxMTc4LjI4OSw5MDQuNTA0QzExNzguMTI2LDkwNS4zNTggMTE3OC4wNDUsOTA2LjE3MiAxMTc4LjA0NSw5MDYuOTQ1TDExNzguMjg5LDkwNi45NDVMMTE3OC4wNDUsOTA3LjQzNEwxMTc4LjA0NSw5MDguNDFDMTE3OC4zMyw5MDguNjk1IDExNzguNzM3LDkwOS41OSAxMTc5LjI2Niw5MTEuMDk2QzExODAuMjQyLDkxMi4wMzIgMTE4MC43MzEsOTEzLjE3MSAxMTgwLjczMSw5MTQuNTE0QzExODEuNzQ4LDkxNS4zMjcgMTE4Mi40OCw5MTUuNzM0IDExODIuOTI4LDkxNS43MzRDMTE4Mi45MjgsOTE2LjQ2NyAxMTgzLjgyMyw5MTcuNDQzIDExODUuNjEzLDkxOC42NjRMMTE4Ni4zNDYsOTE4LjY2NEwxMTg2LjM0Niw5MTkuODg1TDExODkuMjc1LDkyMS4zNUMxMTg5LjI3NSw5MjIuMDAxIDExODkuOTI2LDkyMi4zMjYgMTE5MS4yMjksOTIyLjMyNkwxMTk3LjgyLDkyNC4yNzlDMTE5OC4wNjUsOTI0LjI3OSAxMTk4Ljg3OCw5MjQuNjg2IDEyMDAuMjYyLDkyNS41TDEyMDEuMjM4LDkyNS41TDEyMDEuOTcxLDkyNS4wMTJMMTIwMi40NTksOTI1LjAxMkMxMjAyLjk4OCw5MjUuNSAxMjAzLjM5NSw5MjUuNzQ0IDEyMDMuNjgsOTI1Ljc0NEwxMjA1LjM4OSw5MjUuMjU2QzEyMDUuMzg5LDkyNC42ODYgMTIwNS4zMDcsOTIzLjk1NCAxMjA1LjE0NSw5MjMuMDU5TDEyMDUuMzg5LDkyMS4zNUMxMjA1LjIyNiw5MTkuODAzIDEyMDUuMTQ1LDkxOC4yNTcgMTIwNS4xNDUsOTE2LjcxMUwxMjA1LjE0NSw5MTYuNDY3QzEyMDUuMTQ1LDkxNi4zMDQgMTIwNS4wNjMsOTE2LjIyMyAxMjA0LjksOTE2LjIyM0MxMjA1LjIyNiw5MTUuNjk0IDEyMDUuMzg5LDkxNS4yODcgMTIwNS4zODksOTE1LjAwMkMxMjA1LjA2Myw5MTQuNDczIDEyMDQuOSw5MTMuOTg1IDEyMDQuOSw5MTMuNTM3TDEyMDQuOSw5MTIuMzE2QzEyMDMuNDM2LDkxMi4xMTMgMTIwMi4xMzQsOTExLjYyNSAxMjAwLjk5NCw5MTAuODUyQzEyMDAuMDk5LDkxMS4wMTQgMTE5OS4zNjcsOTExLjA5NiAxMTk4Ljc5Nyw5MTEuMDk2TDExOTguNTUzLDkxMS4wOTZDMTE5Ny4wODgsOTA4Ljk4IDExOTYuMTkzLDkwNy45MjIgMTE5NS44NjcsOTA3LjkyMkMxMTk1LjA1Myw5MDcuMDY3IDExOTQuMjQsOTA1LjQ0IDExOTMuNDI2LDkwMy4wMzlDMTE5My45MTQsOTAyLjIyNSAxMTk0LjE1OCw5MDEuNTc0IDExOTQuMTU4LDkwMS4wODZMMTE5My45MTQsODk5LjYyMUwxMTk0LjQwMiw4OTguNjQ1QzExOTQuMjQsODk3LjAxNyAxMTkzLjk5NSw4OTYuMDQgMTE5My42Nyw4OTUuNzE1TDExOTMuNjcsODk1LjIyN0wxMTk0LjE1OCw4OTQuNDk0TDExOTQuMTU4LDg5My4yNzNDMTE5NC4xNTgsODkzLjExMSAxMTk0LjA3Nyw4OTMuMDI5IDExOTMuOTE0LDg5My4wMjlMMTE5NC4xNTgsODkyLjU0MUwxMTk0LjE1OCw4OTEuMzJDMTE5NC4xNTgsODkxLjE1OCAxMTk0LjA3Nyw4OTEuMDc2IDExOTMuOTE0LDg5MS4wNzZDMTE5NC4yNCw4OTAuNTQ3IDExOTQuNDAyLDg5MC4wNTkgMTE5NC40MDIsODg5LjYxMUwxMTk0LjQwMiw4ODkuMzY3QzExOTQuMDc3LDg4OC44NzkgMTE5My44MzMsODg4LjMwOSAxMTkzLjY3LDg4Ny42NThDMTE5My44MzMsODg1LjU0MiAxMTkzLjkxNCw4ODMuODMzIDExOTMuOTE0LDg4Mi41MzFMMTE5My45MTQsODgxLjMxMUMxMTkzLjkxNCw4ODEuMTQ4IDExOTQuMDc3LDg4MC40OTcgMTE5NC40MDIsODc5LjM1N0wxMTk0LjQwMiw4NzkuMTEzQzExOTQuNDAyLDg3OC43ODggMTE5NC4xNTgsODc4LjYyNSAxMTkzLjY3LDg3OC42MjVMMTE5NC40MDIsODc2LjE4NEMxMTk0LjQwMiw4NzUuODE3IDExOTQuMzIxLDg3NS40OTIgMTE5NC4xNTgsODc1LjIwN0MxMTk0LjMyMSw4NzQuOTIyIDExOTQuNDAyLDg3NC41OTcgMTE5NC40MDIsODc0LjIzTDExOTQuNDAyLDg3My45ODZDMTE5My45MTQsODczLjQ1NyAxMTkzLjY3LDg3My4wNSAxMTkzLjY3LDg3Mi43NjZDMTE5My45OTUsODcyLjIzNyAxMTk0LjE1OCw4NzEuNzQ4IDExOTQuMTU4LDg3MS4zMDFMMTE5NC4xNTgsODcxLjA1N0MxMTk0LjE1OCw4NzAuODk0IDExOTQuMDc3LDg3MC44MTIgMTE5My45MTQsODcwLjgxMkMxMTkzLjkxNCw4NjkuNDI5IDExOTUuMDc0LDg2OC4yMDggMTE5Ny4zOTMsODY3LjE1QzExOTcuMzkzLDg2NS44NDggMTE5OC4wMjQsODY1LjE5NyAxMTk5LjI4NSw4NjUuMTk3TDEyMDAuOTk0LDg2NS40NDFDMTIwMC45OTQsODY0Ljg3MiAxMjAxLjg4OSw4NjQuMzgzIDEyMDMuNjgsODYzLjk3N0wxMjA0LjksODY0LjIyMUwxMjA1LjE0NSw4NjIuNTEyTDEyMDUuMTQ1LDg1OC42MDVDMTIwNS4xNDUsODU4LjAzNiAxMjA1LjIyNiw4NTcuMzAzIDEyMDUuMzg5LDg1Ni40MDhDMTIwNS4yNjcsODU1Ljc1NyAxMjA1LjEwNCw4NTUuNDMyIDEyMDQuOSw4NTUuNDMyTDEyMDUuMzg5LDg1NC40NTVDMTIwNS4wNjMsODUzLjkyNiAxMjA0LjksODUzLjQzOCAxMjA0LjksODUyLjk5TDEyMDQuOSw4NTIuNzQ2QzEyMDQuOSw4NTIuMjk4IDEyMDUuMDYzLDg1MS44MSAxMjA1LjM4OSw4NTEuMjgxTDEyMDEuNzI3LDg1MC41NDlMMTIwMS4yMzgsODUwLjU0OUMxMjAwLjc1LDg1MC45MTUgMTE5OS43NzMsODUxLjQwMyAxMTk4LjMwOSw4NTIuMDE0Wk0xMjExLjQ5Miw4NTIuMDE0QzEyMTEuNTMzLDg1My4xNTMgMTIxMS42OTYsODUzLjcyMyAxMjExLjk4MSw4NTMuNzIzQzEyMTEuNjU1LDg1NC4yMTEgMTIxMS40OTIsODU0Ljc4MSAxMjExLjQ5Miw4NTUuNDMyQzEyMTEuNTMzLDg1Ni43MzQgMTIxMS42OTYsODU3LjM4NSAxMjExLjk4MSw4NTcuMzg1TDEyMTEuNzM2LDg1Ny44NzNMMTIxMS43MzYsODU4LjYwNUMxMjExLjczNiw4NTguNzY4IDEyMTEuODE4LDg1OC44NSAxMjExLjk4MSw4NTguODVMMTIxMS40OTIsODYwLjU1OUMxMjExLjk4MSw4NjEuMzcyIDEyMTIuMjI1LDg2Mi4xODYgMTIxMi4yMjUsODYzTDEyMTIuMjI1LDg2NC4yMjFMMTIxMy45MzQsODY0LjQ2NUwxMjE1LjY0Myw4NjQuMjIxQzEyMTUuNjQzLDg2NC40NjUgMTIxNS44ODcsODY0LjcwOSAxMjE2LjM3NSw4NjQuOTUzTDEyMTcuNTk2LDg2NC45NTNDMTIxNy41OTYsODY1LjcyNiAxMjE4Ljk3OSw4NjYuNjIxIDEyMjEuNzQ2LDg2Ny42MzlMMTIyMy42OTksODY4Ljg1OUwxMjI2LjE0MSw4NjguODU5QzEyMzAuMjEsODY3LjY3OSAxMjMyLjI0NCw4NjYuMjE0IDEyMzIuMjQ0LDg2NC40NjVDMTIzMi43NzMsODY0LjQ2NSAxMjMzLjA5OSw4NjMuMjQ0IDEyMzMuMjIxLDg2MC44MDNDMTIzMi44OTUsODYwLjgwMyAxMjMyLjczMiw4NjAuNjQgMTIzMi43MzIsODYwLjMxNEwxMjMyLjk3Nyw4NTguODVDMTIzMi40MDcsODU4LjAzNiAxMjMwLjA0Nyw4NTYuNTcxIDEyMjUuODk3LDg1NC40NTVDMTIyNS44OTcsODU0LjAwNyAxMjIzLjk0Myw4NTMuMjc1IDEyMjAuMDM3LDg1Mi4yNThDMTIxOC42OTQsODUxLjI4MSAxMjE2LjI1Myw4NTAuNzkzIDEyMTIuNzEzLDg1MC43OTNDMTIxMi4yNjUsODUwLjkxNSAxMjExLjg1OCw4NTEuMzIyIDEyMTEuNDkyLDg1Mi4wMTRaTTEyMTEuNzM2LDkxMy43ODFMMTIxMS43MzYsOTE0LjI3QzEyMTEuNzM2LDkxNC40MzIgMTIxMS44MTgsOTE0LjUxNCAxMjExLjk4MSw5MTQuNTE0TDEyMTEuNzM2LDkxNS4wMDJDMTIxMS44MTgsOTE2Ljc5MiAxMjExLjk4MSw5MTcuNjg3IDEyMTIuMjI1LDkxNy42ODdMMTIxMS45ODEsOTE4LjE3NkwxMjExLjk4MSw5MTkuMzk2QzEyMTEuOTgxLDkxOS41NTkgMTIxMi4wNjIsOTE5LjY0MSAxMjEyLjIyNSw5MTkuNjQxQzEyMTEuODk5LDkyMC4xNyAxMjExLjczNiw5MjAuNTc2IDEyMTEuNzM2LDkyMC44NjFDMTIxMi4wNjIsOTIxLjM5IDEyMTIuMjI1LDkyMS44NzkgMTIxMi4yMjUsOTIyLjMyNkMxMjExLjczNiw5MjMuNTA2IDEyMTEuNDkyLDkyNC4xNTcgMTIxMS40OTIsOTI0LjI3OUMxMjExLjgxOCw5MjUuMjU2IDEyMTIuNDY5LDkyNS43NDQgMTIxMy40NDUsOTI1Ljc0NEwxMjEzLjY5LDkyNS43NDRDMTIxMy45MzQsOTI1LjMzNyAxMjE1Ljg4Nyw5MjQuOTMgMTIxOS41NDksOTI0LjUyM0MxMjIwLjg5Miw5MjQuNTIzIDEyMjIuNDM4LDkyMy45NTQgMTIyNC4xODgsOTIyLjgxNEMxMjI1LjY1Miw5MjIuODE0IDEyMjYuMzg1LDkyMi41NyAxMjI2LjM4NSw5MjIuMDgyQzEyMjYuMzg1LDkyMS4zMDkgMTIyNy42ODcsOTIwLjY1OCAxMjMwLjI5MSw5MjAuMTI5TDEyMzMuNDY1LDkxNS4yNDZMMTIzMy40NjUsOTE1LjAwMkwxMjMyLjI0NCw5MTEuMzRDMTIzMS42NzUsOTExLjAxNCAxMjMxLjAyMyw5MTAuMjgyIDEyMzAuMjkxLDkwOS4xNDNMMTIyNy4xMTcsOTA3LjY3OEMxMjI1Ljk3OCw5MDcuODQgMTIyNS4zMjcsOTA3LjkyMiAxMjI1LjE2NCw5MDcuOTIyQzEyMjMuNzQsOTA3Ljc1OSAxMjIyLjg0NSw5MDcuNjc4IDEyMjIuNDc5LDkwNy42NzhDMTIyMi4wMzEsOTA3LjY3OCAxMjIxLjIxNyw5MDguNDEgMTIyMC4wMzcsOTA5Ljg3NUMxMjE3LjI3LDkxMS4zNCAxMjE0LjkxLDkxMi4wNzIgMTIxMi45NTcsOTEyLjA3MkMxMjEyLjE0Myw5MTIuMDcyIDEyMTEuNzM2LDkxMi42NDIgMTIxMS43MzYsOTEzLjc4MVoiIHN0eWxlPSJmaWxsOnJnYigxMjgsMTI4LDEyOCk7ZmlsbC1ydWxlOm5vbnplcm87Ii8+CiAgICAgICAgICAgIDxwYXRoIGQ9Ik0xMjQ0LjYzNCw4NDQuNjg5QzEyNDUuNDA3LDg0NS4wMTUgMTI0Ni4zODQsODQ1LjE3OCAxMjQ3LjU2NCw4NDUuMTc4QzEyNDcuNzY3LDg0NS4xNzggMTI0OC41ODEsODQ1LjA5NiAxMjUwLjAwNSw4NDQuOTM0QzEyNTAuNjU2LDg0NS4wNTYgMTI1MC45ODIsODQ1LjIxOCAxMjUwLjk4Miw4NDUuNDIyQzEyNTIuMTIxLDg0NS4yNTkgMTI1Mi44NTQsODQ1LjA5NiAxMjUzLjE3OSw4NDQuOTM0TDEyNTQuODg4LDg0NS4xNzhDMTI1NS4yOTUsODQ1LjE3OCAxMjU1Ljk0Niw4NDUuMDk2IDEyNTYuODQxLDg0NC45MzRDMTI1Ny42OTYsODQ1LjA5NiAxMjU4LjUxLDg0NS4xNzggMTI1OS4yODMsODQ1LjE3OEMxMjYwLjU4NSw4NDUuMTc4IDEyNjEuMjM2LDg0NS4wMTUgMTI2MS4yMzYsODQ0LjY4OUMxMjYxLjg0Niw4NDUuMDE1IDEyNjIuNTc5LDg0NS4xNzggMTI2My40MzMsODQ1LjE3OEwxMjYzLjkyMSw4NDQuOTM0TDEyNjQuNDEsODQ1LjE3OEMxMjY1LjA2MSw4NDUuMDU2IDEyNjUuMzg2LDg0NC44OTMgMTI2NS4zODYsODQ0LjY4OUwxMjY2LjYwNyw4NDQuOTM0TDEyNjcuNTg0LDg0NC45MzRDMTI2OC4zOTcsODQ0LjkzNCAxMjY5LjYxOCw4NDUuMDE1IDEyNzEuMjQ2LDg0NS4xNzhMMTI3MS4yNDYsODQ0LjkzNEwxMjcxLjczNCw4NDUuMTc4QzEyNzIuNTQ4LDg0NS4xNzggMTI3Mi45NTUsODQ1LjAxNSAxMjcyLjk1NSw4NDQuNjg5QzEyNzMuOTMxLDg0NS4wMTUgMTI3NS4xNTIsODQ1LjE3OCAxMjc2LjYxNyw4NDUuMTc4QzEyNzcuMTA1LDg0NS4wMTUgMTI3Ny4zNDksODQ0Ljg1MiAxMjc3LjM0OSw4NDQuNjg5QzEyNzcuODc4LDg0NS4wMTUgMTI3OC4zNjYsODQ1LjE3OCAxMjc4LjgxNCw4NDUuMTc4TDEyNzkuMDU4LDg0NS4xNzhMMTI4MC41MjMsODQ0LjkzNEMxMjgwLjgwOCw4NDUuMDk2IDEyODEuMjE1LDg0NS4xNzggMTI4MS43NDQsODQ1LjE3OEwxMjgyLjcyLDg0NC42ODlDMTI4NC4xMDQsODQ0Ljg1MiAxMjg1LjI0Myw4NDQuOTM0IDEyODYuMTM4LDg0NC45MzRDMTI4Ni4zMDEsODQ0LjkzNCAxMjg2LjM4Miw4NDQuODUyIDEyODYuMzgyLDg0NC42ODlDMTI4Ny4wMzMsODQ1LjAxNSAxMjg3LjkyOSw4NDUuMTc4IDEyODkuMDY4LDg0NS4xNzhMMTI5MC4wNDQsODQ1LjE3OEMxMjkwLjIwNyw4NDUuMTc4IDEyOTAuMjg5LDg0NS4wOTYgMTI5MC4yODksODQ0LjkzNEwxMjkwLjc3Nyw4NDUuMTc4TDEyOTIuOTc0LDg0NS4xNzhDMTI5My43ODgsODQ1LjE3OCAxMjk0LjE5NSw4NDUuMDE1IDEyOTQuMTk1LDg0NC42ODlMMTI5NS4xNzEsODQ1LjE3OEMxMjk2LjQ3NCw4NDUuMDU2IDEyOTcuMTI1LDg0NC44OTMgMTI5Ny4xMjUsODQ0LjY4OUMxMjk3Ljg1Nyw4NDUuMDE1IDEyOTguNjcxLDg0NS4xNzggMTI5OS41NjYsODQ1LjE3OEwxMjk5LjU2Niw4NDQuOTM0TDEzMDAuMDU0LDg0NS4xNzhMMTMwMC43ODcsODQ1LjE3OEMxMzAwLjk0OSw4NDUuMTc4IDEzMDEuMDMxLDg0NS4wOTYgMTMwMS4wMzEsODQ0LjkzNEwxMzAxLjUxOSw4NDUuMTc4TDEzMDIuNzQsODQ1LjE3OEMxMzAzLjU1NCw4NDUuMTc4IDEzMDMuOTYsODQ1LjAxNSAxMzAzLjk2LDg0NC42ODlDMTMwNC40ODksODQ1LjAxNSAxMzA0Ljk3OCw4NDUuMTc4IDEzMDUuNDI1LDg0NS4xNzhMMTMwNi4xNTgsODQ1LjE3OEMxMzA2Ljk3Miw4NDUuMTc4IDEzMDcuMzc4LDg0NS4wMTUgMTMwNy4zNzgsODQ0LjY4OUMxMzA5LjQ5NCw4NDUuMDU2IDEzMTAuNTUyLDg0NS4zIDEzMTAuNTUyLDg0NS40MjJDMTMxMS4zNjYsODQ1LjA5NiAxMzExLjc3Myw4NDQuODUyIDEzMTEuNzczLDg0NC42ODlMMTMxMi4yNjEsODQ0LjkzNEwxMzEyLjk5NCw4NDQuOTM0QzEzMTMuMTU2LDg0NC45MzQgMTMxMy4yMzgsODQ0Ljg1MiAxMzEzLjIzOCw4NDQuNjg5QzEzMTMuNjQ1LDg0NC42ODkgMTMxNC4yOTYsODQ1LjM0IDEzMTUuMTkxLDg0Ni42NDNDMTMxNC44NjUsODQ3LjE3MiAxMzE0LjcwMyw4NDcuNTc4IDEzMTQuNzAzLDg0Ny44NjNDMTMxNC44NjUsODQ4LjM1MiAxMzE1LjAyOCw4NDguNTk2IDEzMTUuMTkxLDg0OC41OTZDMTMxNC43MDMsODQ5LjQwOSAxMzE0LjQ1OSw4NTAuMDYxIDEzMTQuNDU5LDg1MC41NDlDMTMxNC40OTksODUxLjIgMTMxNC42NjIsODUxLjUyNSAxMzE0Ljk0Nyw4NTEuNTI1QzEzMTQuNjIxLDg1Mi4wNTQgMTMxNC40NTksODUyLjU0MyAxMzE0LjQ1OSw4NTIuOTlDMTMxNC40NTksODUzLjgwNCAxMzE0LjYyMSw4NTQuMjExIDEzMTQuOTQ3LDg1NC4yMTFDMTMxNC42MjEsODU0LjY5OSAxMzE0LjQ1OSw4NTUuMjY5IDEzMTQuNDU5LDg1NS45MkMxMzE0LjQ5OSw4NTcuMjIyIDEzMTQuNjYyLDg1Ny44NzMgMTMxNC45NDcsODU3Ljg3M0wxMzE0LjcwMyw4NTguMzYxTDEzMTQuNzAzLDg1OS4wOTRDMTMxNC43MDMsODU5LjI1NiAxMzE0Ljc4NCw4NTkuMzM4IDEzMTQuOTQ3LDg1OS4zMzhMMTMxNC40NTksODYxLjA0N0MxMzE0Ljk0Nyw4NjEuODYxIDEzMTUuMTkxLDg2Mi42NzQgMTMxNS4xOTEsODYzLjQ4OEMxMzE1LjE5MSw4NjMuOTc3IDEzMTQuOTQ3LDg2NS4xMTYgMTMxNC40NTksODY2LjkwNkwxMzE0LjQ1OSw4NjcuMTVDMTMxNC40NTksODY3LjMxMyAxMzE0LjU0LDg2Ny4zOTUgMTMxNC43MDMsODY3LjM5NUMxMzE0LjU0LDg2Ny43MiAxMzE0LjQ1OSw4NjcuOTY0IDEzMTQuNDU5LDg2OC4xMjdDMTMxNC44MjUsODY5LjkxNyAxMzE1LjA2OSw4NzAuODEyIDEzMTUuMTkxLDg3MC44MTJMMTMxNC40NTksODcyLjAzM0MxMzE0LjcwMyw4NzMuOTg2IDEzMTQuOTQ3LDg3NC45NjMgMTMxNS4xOTEsODc0Ljk2M0MxMzE0Ljg2NSw4NzUuNzc3IDEzMTQuNzAzLDg3Ni40MjggMTMxNC43MDMsODc2LjkxNkMxMzE0LjcwMyw4NzYuOTk3IDEzMTQuODY1LDg3Ny44OTMgMTMxNS4xOTEsODc5LjYwMkMxMzE0Ljg2NSw4ODAuMTMxIDEzMTQuNzAzLDg4MC41MzcgMTMxNC43MDMsODgwLjgyMkMxMzE1LjAyOCw4ODEuMzUxIDEzMTUuMTkxLDg4MS44MzkgMTMxNS4xOTEsODgyLjI4N0MxMzE0LjcwMyw4ODMuODMzIDEzMTQuNDU5LDg4NC44MSAxMzE0LjQ1OSw4ODUuMjE3TDEzMTQuNzAzLDg4NS4yMTdMMTMxNC40NTksODg1LjcwNUwxMzE0LjQ1OSw4ODYuMTkzQzEzMTQuNDk5LDg4Ny4xMjkgMTMxNC43NDMsODg4LjAyNCAxMzE1LjE5MSw4ODguODc5QzEzMTQuODY1LDg4OS41MyAxMzE0LjcwMyw4OTAuNDI1IDEzMTQuNzAzLDg5MS41NjRMMTMxNC43MDMsODkzLjUxOEMxMzE0LjcwMyw4OTMuNjggMTMxNC43ODQsODkzLjc2MiAxMzE0Ljk0Nyw4OTMuNzYyTDEzMTQuNzAzLDg5NC4yNUwxMzE0LjcwMyw4OTQuNDk0QzEzMTQuNzQzLDg5NS4zMDggMTMxNC45MDYsODk1LjcxNSAxMzE1LjE5MSw4OTUuNzE1TDEzMTQuOTQ3LDg5Ni4yMDNMMTMxNC45NDcsODk3LjkxMkMxMzE0Ljk0Nyw4OTguMDc1IDEzMTUuMDI4LDg5OC4xNTYgMTMxNS4xOTEsODk4LjE1NkwxMzE0LjcwMyw4OTkuMTMzTDEzMTQuOTQ3LDkwMC4zNTNDMTMxNC42MjEsOTAyLjc5NSAxMzE0LjQ1OSw5MDQuNTg1IDEzMTQuNDU5LDkwNS43MjVMMTMxNC43MDMsOTA1LjcyNUwxMzE0LjQ1OSw5MDYuMjEzQzEzMTQuNTgxLDkwNi44NjQgMTMxNC43NDMsOTA3LjE4OSAxMzE0Ljk0Nyw5MDcuMTg5QzEzMTQuNjIxLDkwNy43MTggMTMxNC40NTksOTA4LjIwNyAxMzE0LjQ1OSw5MDguNjU0QzEzMTQuNzg0LDkwOS40NjggMTMxNS4wMjgsOTA5Ljg3NSAxMzE1LjE5MSw5MDkuODc1QzEzMTQuODY1LDkxMC40MDQgMTMxNC43MDMsOTEwLjg5MiAxMzE0LjcwMyw5MTEuMzRMMTMxNC43MDMsOTEyLjgwNUMxMzE0LjcwMyw5MTIuOTY3IDEzMTQuNzg0LDkxMy4wNDkgMTMxNC45NDcsOTEzLjA0OUwxMzE0LjcwMyw5MTMuNTM3TDEzMTQuNzAzLDkxNC43NThDMTMxNC43MDMsOTE0LjkyMSAxMzE0Ljc4NCw5MTUuMDAyIDEzMTQuOTQ3LDkxNS4wMDJMMTMxNC43MDMsOTE1LjQ5QzEzMTQuNzg0LDkxNy4yODEgMTMxNC45NDcsOTE4LjE3NiAxMzE1LjE5MSw5MTguMTc2TDEzMTQuOTQ3LDkxOC42NjRMMTMxNC45NDcsOTE5Ljg4NUMxMzE0Ljk0Nyw5MjAuMDQ4IDEzMTUuMDI4LDkyMC4xMjkgMTMxNS4xOTEsOTIwLjEyOUMxMzE0Ljg2NSw5MjAuNjU4IDEzMTQuNzAzLDkyMS4wNjUgMTMxNC43MDMsOTIxLjM1QzEzMTUuMDI4LDkyMS44NzkgMTMxNS4xOTEsOTIyLjM2NyAxMzE1LjE5MSw5MjIuODE0QzEzMTUuMTkxLDkyMy4xNCAxMzE0Ljk0Nyw5MjMuNzEgMTMxNC40NTksOTI0LjUyM0MxMzE0LjY2Miw5MjUuNjYzIDEzMTQuOTA2LDkyNi4yMzIgMTMxNS4xOTEsOTI2LjIzMkwxMzE0LjQ1OSw5MjguNDNDMTMxNC41ODEsOTI5LjA4MSAxMzE0Ljc0Myw5MjkuNDA2IDEzMTQuOTQ3LDkyOS40MDZDMTMxNC45NDcsOTMwLjE3OSAxMzEzLjk3LDkzMC44MyAxMzEyLjAxNyw5MzEuMzU5TDEzMDguNTk5LDkzMC42MjdDMTMwNy4yOTcsOTMwLjc5IDEzMDYuNjQ2LDkzMS4wMzQgMTMwNi42NDYsOTMxLjM1OUMxMzA2LjExNyw5MzEuMDM0IDEzMDUuNjI5LDkzMC44NzEgMTMwNS4xODEsOTMwLjg3MUMxMzA1LjAxOCw5MzAuODcxIDEzMDQuOTM3LDkzMC45NTIgMTMwNC45MzcsOTMxLjExNUwxMzAzLjk2LDkzMC42MjdDMTMwMi45ODQsOTMwLjc0OSAxMzAyLjQ5Niw5MzAuOTEyIDEzMDIuNDk2LDkzMS4xMTVMMTMwMi4wMDcsOTMwLjg3MUwxMzAxLjc2Myw5MzAuODcxQzEzMDAuOTQ5LDkzMC45MTIgMTMwMC41NDMsOTMxLjA3NSAxMzAwLjU0Myw5MzEuMzU5QzEzMDAuMDE0LDkzMS4wMzQgMTI5OS41MjUsOTMwLjg3MSAxMjk5LjA3OCw5MzAuODcxQzEyOTguOTE1LDkzMC44NzEgMTI5OC44MzQsOTMwLjk1MiAxMjk4LjgzNCw5MzEuMTE1QzEyOTguMDIsOTMwLjc5IDEyOTcuMzY5LDkzMC42MjcgMTI5Ni44OCw5MzAuNjI3TDEyOTUuOTA0LDkzMS4xMTVMMTI5My43MDcsOTMwLjg3MUwxMjkyLjQ4Niw5MzEuMTE1TDEyOTEuMDIxLDkzMC44NzFDMTI5MC41MzMsOTMxLjAzNCAxMjkwLjI4OSw5MzEuMTk3IDEyOTAuMjg5LDkzMS4zNTlMMTI4OS44LDkzMS4xMTVMMTI4Ny42MDMsOTMxLjExNUMxMjg3LjQ0LDkzMS4xMTUgMTI4Ny4zNTksOTMxLjE5NyAxMjg3LjM1OSw5MzEuMzU5QzEyODYuODMsOTMxLjAzNCAxMjg2LjM0Miw5MzAuODcxIDEyODUuODk0LDkzMC44NzFMMTI4NS42NSw5MzAuODcxQzEyODUuNDg3LDkzMC44NzEgMTI4NS40MDYsOTMwLjk1MiAxMjg1LjQwNiw5MzEuMTE1TDEyODQuOTE4LDkzMC44NzFDMTI4NC4zODksOTMwLjg3MSAxMjgzLjk4Miw5MzAuOTUyIDEyODMuNjk3LDkzMS4xMTVMMTI4Mi4yMzIsOTMwLjg3MUwxMjgwLjc2Nyw5MzAuODcxQzEyODAuNDAxLDkzMC44NzEgMTI4MC4wNzUsOTMwLjk1MiAxMjc5Ljc5MSw5MzEuMTE1QzEyNzkuNTA2LDkzMC45NTIgMTI3OS4xOCw5MzAuODcxIDEyNzguODE0LDkzMC44NzFMMTI3Ny41OTMsOTMwLjg3MUMxMjc3LjQzMSw5MzAuODcxIDEyNzcuMzQ5LDkzMC45NTIgMTI3Ny4zNDksOTMxLjExNUMxMjc3LjAyNCw5MzAuOTUyIDEyNzYuNzgsOTMwLjg3MSAxMjc2LjYxNyw5MzAuODcxQzEyNzYuMDg4LDkzMC44NzEgMTI3NC43MDQsOTMwLjc5IDEyNzIuNDY2LDkzMC42MjdMMTI3Mi40NjYsOTMwLjg3MUwxMjcxLjk3OCw5MzAuNjI3QzEyNzAuODc5LDkzMC43OSAxMjcwLjMxLDkzMS4wMzQgMTI3MC4yNjksOTMxLjM1OUMxMjY5Ljc0LDkzMS4wMzQgMTI2OS4yNTIsOTMwLjg3MSAxMjY4LjgwNCw5MzAuODcxTDEyNjYuNjA3LDkzMC44NzFDMTI2Ni40NDQsOTMwLjg3MSAxMjY2LjM2Myw5MzAuOTUyIDEyNjYuMzYzLDkzMS4xMTVDMTI2Ni4wMzcsOTMwLjk1MiAxMjY1LjMwNSw5MzAuNzkgMTI2NC4xNjYsOTMwLjYyN0MxMjYyLjc0MSw5MzAuNzkgMTI2MS41MjEsOTMwLjg3MSAxMjYwLjUwMyw5MzAuODcxTDEyNTkuNzcxLDkzMC44NzFDMTI1OS42MDgsOTMwLjg3MSAxMjU5LjUyNyw5MzAuOTUyIDEyNTkuNTI3LDkzMS4xMTVDMTI1OS4yNDIsOTMwLjk1MiAxMjU4LjI2Niw5MzAuNzkgMTI1Ni41OTcsOTMwLjYyN0MxMjU1LjYyMSw5MzAuODcxIDEyNTUuMTMyLDkzMS4xMTUgMTI1NS4xMzIsOTMxLjM1OUwxMjUzLjQyMyw5MzEuMTE1TDEyNTAuOTgyLDkzMS4xMTVMMTI1MC40OTQsOTMxLjM1OUMxMjUwLjQ5NCw5MzEuMjM3IDEyNTAuMjUsOTMwLjk5MyAxMjQ5Ljc2MSw5MzAuNjI3QzEyNDkuMzU0LDkzMC44NzEgMTI0OC40NTksOTMxLjExNSAxMjQ3LjA3Niw5MzEuMzU5TDEyNDUuODU1LDkzMC42MjdMMTI0NS42MTEsOTMwLjYyN0MxMjQ0Ljk2LDkzMC45NTIgMTI0NC42MzQsOTMxLjE5NyAxMjQ0LjYzNCw5MzEuMzU5QzEyNDQuMTA1LDkzMS4wMzQgMTI0My42MTcsOTMwLjg3MSAxMjQzLjE2OSw5MzAuODcxTDEyNDMuMTY5LDkzMS4xMTVMMTI0Mi42ODEsOTMwLjg3MUwxMjQxLjk0OSw5MzAuODcxTDEyNDEuNDYsOTMxLjExNUMxMjQwLjk3Miw5MzAuMzgzIDEyNDAuNzI4LDkyOS44MTMgMTI0MC43MjgsOTI5LjQwNkMxMjQwLjg5MSw5MjcuMzcyIDEyNDAuOTcyLDkyNi4xNTEgMTI0MC45NzIsOTI1Ljc0NEMxMjQwLjk3Miw5MjQuOTMgMTI0MC44MDksOTI0LjUyMyAxMjQwLjQ4NCw5MjQuNTIzQzEyNDAuODA5LDkyMy44NzIgMTI0MC45NzIsOTIzLjMwMyAxMjQwLjk3Miw5MjIuODE0TDEyNDAuNzI4LDkyMi44MTRMMTI0MC45NzIsOTIyLjMyNkMxMjQwLjk3Miw5MjEuNzU2IDEyNDAuODkxLDkyMS4wMjQgMTI0MC43MjgsOTIwLjEyOUwxMjQwLjk3Miw5MTguNDJDMTI0MC44MDksOTE2Ljg3NCAxMjQwLjcyOCw5MTUuMzI3IDEyNDAuNzI4LDkxMy43ODFMMTI0MC43MjgsOTEzLjUzN0MxMjQwLjcyOCw5MTMuMzc0IDEyNDAuNjQ3LDkxMy4yOTMgMTI0MC40ODQsOTEzLjI5M0MxMjQwLjgwOSw5MTIuNzY0IDEyNDAuOTcyLDkxMi4zNTcgMTI0MC45NzIsOTEyLjA3MkMxMjQwLjY0Nyw5MTEuNTQzIDEyNDAuNDg0LDkxMS4xMzYgMTI0MC40ODQsOTEwLjg1MkwxMjQwLjcyOCw5MDcuNDM0TDEyNDAuNDg0LDkwNy40MzRDMTI0MC44MDksOTA2LjkwNSAxMjQwLjk3Miw5MDYuNDE2IDEyNDAuOTcyLDkwNS45NjlMMTI0MC45NzIsOTAzLjc3MUMxMjQwLjk3Miw5MDIuOTU4IDEyNDAuODA5LDkwMi41NTEgMTI0MC40ODQsOTAyLjU1MUwxMjQwLjcyOCw5MDIuMDYyQzEyNDAuNzI4LDkwMS40OTMgMTI0MC42NDcsOTAwLjc2IDEyNDAuNDg0LDg5OS44NjVDMTI0MC45NzIsODk5LjAxMSAxMjQxLjIxNiw4OTguMTk3IDEyNDEuMjE2LDg5Ny40MjRDMTI0MS4yMTYsODk3LjI2MSAxMjQxLjEzNSw4OTcuMTggMTI0MC45NzIsODk3LjE4TDEyNDEuMjE2LDg5Ni42OTFMMTI0MS4yMTYsODk1Ljk1OUMxMjQwLjg5MSw4OTUuMzA4IDEyNDAuNjQ3LDg5NC45ODIgMTI0MC40ODQsODk0Ljk4MkwxMjQwLjcyOCw4OTQuNDk0TDEyNDAuNzI4LDg5My43NjJDMTI0MC43MjgsODkzLjU5OSAxMjQwLjY0Nyw4OTMuNTE4IDEyNDAuNDg0LDg5My41MThDMTI0MC45NzIsODkyLjQ2IDEyNDEuMjE2LDg5MS43MjcgMTI0MS4yMTYsODkxLjMyTDEyNDEuMjE2LDg5MS4wNzZDMTI0MC44OTEsODkwLjQyNSAxMjQwLjY0Nyw4OTAuMSAxMjQwLjQ4NCw4OTAuMUMxMjQwLjgwOSw4ODkuNTcxIDEyNDAuOTcyLDg4OS4wODIgMTI0MC45NzIsODg4LjYzNUwxMjQwLjk3Miw4ODcuNjU4QzEyNDAuOTcyLDg4Ny4wODkgMTI0MC44OTEsODg2LjM1NiAxMjQwLjcyOCw4ODUuNDYxQzEyNDAuODkxLDg4NS4yMTcgMTI0MC45NzIsODg0LjcyOCAxMjQwLjk3Miw4ODMuOTk2TDEyNDAuNzI4LDg4My45OTZMMTI0MC45NzIsODgzLjUwOEwxMjQwLjk3Miw4ODMuMjY0QzEyNDAuOTcyLDg4Mi4xMjQgMTI0MC44MDksODgxLjU1NSAxMjQwLjQ4NCw4ODEuNTU1QzEyNDAuODA5LDg4MC43NDEgMTI0MS4wNTQsODgwLjMzNCAxMjQxLjIxNiw4ODAuMzM0TDEyNDAuOTcyLDg3OS44NDZMMTI0MC45NzIsODc4LjEzN0MxMjQwLjk3Miw4NzcuOTc0IDEyNDAuODA5LDg3Ny4zMjMgMTI0MC40ODQsODc2LjE4NEMxMjQwLjYwNiw4NzUuMjA3IDEyNDAuODUsODc0LjcxOSAxMjQxLjIxNiw4NzQuNzE5QzEyNDAuODkxLDg3My45MDUgMTI0MC42NDcsODczLjQ5OCAxMjQwLjQ4NCw4NzMuNDk4QzEyNDAuODA5LDg3Mi42NDQgMTI0MC45NzIsODcxLjk5MiAxMjQwLjk3Miw4NzEuNTQ1QzEyNDAuODA5LDg3MS4wNTcgMTI0MC42NDcsODcwLjgxMiAxMjQwLjQ4NCw4NzAuODEyQzEyNDAuODA5LDg3MC4yODQgMTI0MC45NzIsODY5Ljg3NyAxMjQwLjk3Miw4NjkuNTkyTDEyNDAuNzI4LDg2OC42MTVMMTI0MC45NzIsODY4LjEyN0wxMjQwLjQ4NCw4NjYuOTA2QzEyNDAuNjA2LDg2Ni4yNTUgMTI0MC43NjksODY1LjkzIDEyNDAuOTcyLDg2NS45M0wxMjQwLjcyOCw4NjQuOTUzTDEyNDAuOTcyLDg2Mi41MTJDMTI0MC44MDksODYyLjAyMyAxMjQwLjY0Nyw4NjEuNzc5IDEyNDAuNDg0LDg2MS43NzlMMTI0MC43MjgsODU4Ljg1TDEyNDAuNzI4LDg1NS42NzZDMTI0MC43MjgsODU1LjEwNiAxMjQwLjgwOSw4NTQuMzc0IDEyNDAuOTcyLDg1My40NzhDMTI0MC44NSw4NTIuODI3IDEyNDAuNjg3LDg1Mi41MDIgMTI0MC40ODQsODUyLjUwMkwxMjQwLjk3Miw4NTEuNTI1QzEyNDAuNjQ3LDg1MC45OTYgMTI0MC40ODQsODUwLjUwOCAxMjQwLjQ4NCw4NTAuMDYxTDEyNDAuNDg0LDg0OS44MTZMMTI0MC45NzIsODQ4LjEwN0wxMjQwLjQ4NCw4NDcuMTMxQzEyNDAuNzI4LDg0Ny4xMzEgMTI0MS4yMTYsODQ2LjM5OCAxMjQxLjk0OSw4NDQuOTM0TDEyNDIuNDM3LDg0NC45MzRMMTI0My42NTgsODQ1LjE3OEMxMjQ0LjMwOSw4NDUuMDU2IDEyNDQuNjM0LDg0NC44OTMgMTI0NC42MzQsODQ0LjY4OVpNMTI3OS43OTEsODUxLjk1OUMxMjc5LjgzMSw4NTMuMTA0IDEyNzkuOTk0LDg1My42NzcgMTI4MC4yNzksODUzLjY3N0MxMjc5Ljk1Myw4NTQuMTY3IDEyNzkuNzkxLDg1NC43NCAxMjc5Ljc5MSw4NTUuMzk0QzEyNzkuODMxLDg1Ni43MDMgMTI3OS45OTQsODU3LjM1NyAxMjgwLjI3OSw4NTcuMzU3TDEyODAuMDM1LDg1Ny44NDdMMTI4MC4wMzUsODU4LjU4NEMxMjgwLjAzNSw4NTguNzQ3IDEyODAuMTE2LDg1OC44MjkgMTI4MC4yNzksODU4LjgyOUwxMjc5Ljc5MSw4NjAuNTQ2QzEyODAuMjc5LDg2MS4zNjQgMTI4MC41MjMsODYyLjE4MiAxMjgwLjUyMyw4NjNMMTI4MC41MjMsODYzLjk3N0MxMjgxLjQ1OSw4NjMuOTc3IDEyODIuNDM1LDg2NC43MDkgMTI4My40NTMsODY2LjE3NEMxMjg1LjMyNCw4NjYuMTc0IDEyODYuNjI3LDg2Ny4yMzIgMTI4Ny4zNTksODY5LjM0OEMxMjg4LjA5MSw4NjkuOTk5IDEyODguNjYxLDg3MC44MTIgMTI4OS4wNjgsODcxLjc4OUwxMjg4LjgyNCw4NzMuMDFMMTI4OS4wNjgsODc0LjcxOUwxMjg4LjU4LDg3NC45NjNDMTI4OC43NDIsODc3LjQwNCAxMjg4LjgyNCw4NzkuMTk1IDEyODguODI0LDg4MC4zMzRMMTI4OC44MjQsODgxLjc5OUMxMjg4LjgyNCw4ODIuNjEzIDEyODguNzQyLDg4My44MzMgMTI4OC41OCw4ODUuNDYxQzEyODguOTA1LDg4NS41MDIgMTI4OS4wNjgsODg1LjY2NCAxMjg5LjA2OCw4ODUuOTQ5TDEyODkuMDY4LDg4Ni40MzdMMTI4OC41OCw4ODcuMTdMMTI4OC41OCw4ODcuOTAyTDEyODkuMDY4LDg4OC42MzVMMTI4OS4wNjgsODkxLjgwOUwxMjg4LjU4LDg5Mi41NDFMMTI4OC41OCw4OTMuMjczTDEyODkuMzEyLDg5NC40OTRDMTI4OS4wMjcsODk0LjQ5NCAxMjg4Ljc4Myw4OTYuNjkxIDEyODguNTgsOTAxLjA4NkMxMjg4Ljc0Miw5MDEuNTc0IDEyODguOTA1LDkwMS44MTggMTI4OS4wNjgsOTAxLjgxOEMxMjg4Ljc0Miw5MDYuMjEzIDEyODcuNzY2LDkwOC40MSAxMjg2LjEzOCw5MDguNDFDMTI4Ni4xMzgsOTA5LjM4NyAxMjg1LjQ4Nyw5MDkuODc1IDEyODQuMTg1LDkwOS44NzVDMTI4NC4xODUsOTEwLjg1MiAxMjgzLjEyNyw5MTEuNTg0IDEyODEuMDExLDkxMi4wNzJMMTI4MC4yNzksOTEyLjA3MkwxMjgwLjAzNSw5MTMuNzgxTDEyODAuMDM1LDkxNC4yN0MxMjgwLjAzNSw5MTQuNDMyIDEyODAuMTE2LDkxNC41MTQgMTI4MC4yNzksOTE0LjUxNEwxMjgwLjAzNSw5MTUuMDAyQzEyODAuMTE2LDkxNi43OTIgMTI4MC4yNzksOTE3LjY4NyAxMjgwLjUyMyw5MTcuNjg3TDEyODAuMjc5LDkxOC4xNzZMMTI4MC4yNzksOTE5LjM5NkMxMjgwLjI3OSw5MTkuNTU5IDEyODAuMzYsOTE5LjY0MSAxMjgwLjUyMyw5MTkuNjQxQzEyODAuMTk3LDkyMC4xNyAxMjgwLjAzNSw5MjAuNTc2IDEyODAuMDM1LDkyMC44NjFDMTI4MC4zNiw5MjEuMzkgMTI4MC41MjMsOTIxLjg3OSAxMjgwLjUyMyw5MjIuMzI2QzEyODAuMDM1LDkyMy41MDYgMTI3OS43OTEsOTI0LjE1NyAxMjc5Ljc5MSw5MjQuMjc5QzEyODAuMTE2LDkyNS4wMTIgMTI4MC40NDIsOTI1LjQxOSAxMjgwLjc2Nyw5MjUuNUwxMjgxLjAxMSw5MjUuNUMxMjgxLjY2Miw5MjUuMTc0IDEyODEuOTg4LDkyNC45MyAxMjgxLjk4OCw5MjQuNzY4TDEyODMuNDUzLDkyNS41TDEyODQuMTg1LDkyNS41QzEyODQuNTUxLDkyNS41IDEyODQuNzk1LDkyNS4wOTMgMTI4NC45MTgsOTI0LjI3OUwxMjg2LjYyNyw5MjQuMjc5QzEyODYuODMsOTI0LjAzNSAxMjg3LjgwNyw5MjMuNzkxIDEyODkuNTU2LDkyMy41NDdDMTI4OS41NTYsOTIzLjA1OSAxMjkwLjY5Niw5MjIuNDg5IDEyOTIuOTc0LDkyMS44MzhDMTI5Mi45NzQsOTIxLjQ3MiAxMjkzLjk1MSw5MjAuODIxIDEyOTUuOTA0LDkxOS44ODVDMTI5NS45MDQsOTE5LjUxOSAxMjk2LjcxOCw5MTguODY3IDEyOTguMzQ1LDkxNy45MzJDMTI5OC4zNDUsOTE3LjQ0MyAxMjk5LjMyMiw5MTYuNzExIDEzMDEuMjc1LDkxNS43MzRMMTMwNC42OTMsOTA4LjE2NkwxMzA0LjkzNyw5MDUuOTY5TDEzMDQuNjkzLDkwNC45OTJDMTMwNC44NTYsOTA0LjM0MSAxMzA0LjkzNyw5MDMuNjkgMTMwNC45MzcsOTAzLjAzOUwxMzA0LjY5Myw5MDEuODE4QzEzMDUuMDE4LDkwMS44MTggMTMwNS4xODEsOTAxLjY1NiAxMzA1LjE4MSw5MDEuMzNMMTMwNS4xODEsOTAwLjU5OEMxMzA0Ljg1Niw4OTkuOTQ3IDEzMDQuNjEyLDg5OS42MjEgMTMwNC40NDksODk5LjYyMUwxMzA0LjY5Myw4OTguNEwxMzA0LjY5Myw4OTcuNjY4QzEzMDQuNjkzLDg5Ny41MDUgMTMwNC42MTIsODk3LjQyNCAxMzA0LjQ0OSw4OTcuNDI0TDEzMDQuNjkzLDg5Ni45MzZMMTMwNC42OTMsODkzLjc2MkMxMzA0LjY5Myw4OTMuNTk5IDEzMDQuNjEyLDg5My41MTggMTMwNC40NDksODkzLjUxOEwxMzA0LjY5Myw4OTMuMDI5TDEzMDQuNjkzLDg5MS4zMkMxMzA0LjY5Myw4OTEuMTU4IDEzMDQuNjEyLDg5MS4wNzYgMTMwNC40NDksODkxLjA3NkMxMzA0Ljc3NCw4OTAuMDU5IDEzMDUuMDE4LDg4OC43NTcgMTMwNS4xODEsODg3LjE3QzEzMDUuMDE4LDg4NS45MDkgMTMwNC45MzcsODg0LjUyNSAxMzA0LjkzNyw4ODMuMDJMMTMwNC45MzcsODgyLjc3NUMxMzA0LjkzNyw4ODIuNjEzIDEzMDQuODU2LDg4Mi41MzEgMTMwNC42OTMsODgyLjUzMUwxMzA0LjkzNyw4ODIuMDQzTDEzMDQuOTM3LDg4MS4wNjZDMTMwNC45MzcsODgwLjkwNCAxMzA0Ljg1Niw4ODAuODIyIDEzMDQuNjkzLDg4MC44MjJDMTMwNC44NTYsODgwLjQ5NyAxMzA0LjkzNyw4ODAuMjUzIDEzMDQuOTM3LDg4MC4wOUwxMzA0LjY5Myw4NzguMzgxQzEzMDUuMDE4LDg3Ny43NyAxMzA1LjE4MSw4NzcuMTE5IDEzMDUuMTgxLDg3Ni40MjhDMTMwNS4xODEsODc2LjI2NSAxMzA1LjAxOCw4NzUuMjg4IDEzMDQuNjkzLDg3My40OThMMTMwNS4xODEsODcyLjUyMUMxMzA1LjE4MSw4NzAuNzcyIDEzMDQuMzY3LDg2Ny45MjMgMTMwMi43NCw4NjMuOTc3TDEzMDEuMDMxLDg2MC41NTlMMTI5OC4zNDUsODU4Ljg1QzEyOTcuMjA2LDg1Ny4yMjIgMTI5Ni4xNDgsODU2LjQwOCAxMjk1LjE3MSw4NTYuNDA4QzEyOTMuMjE4LDg1NS4yMTMgMTI5Mi4yNDIsODU0LjI1NyAxMjkyLjI0Miw4NTMuNTRDMTI5MC4yNDgsODUzLjU0IDEyODcuMjM3LDg1Mi41ODMgMTI4My4yMDksODUwLjY3MUMxMjgwLjkzLDg1MC42NzEgMTI3OS43OTEsODUxLjEgMTI3OS43OTEsODUxLjk1OVpNMTI2NS42Myw4NTIuNzQ2TDEyNjQuMTY2LDg1Mi41MDJDMTI2My45NjIsODUzLjMxNiAxMjYzLjcxOCw4NTMuNzIzIDEyNjMuNDMzLDg1My43MjNMMTI2MS45NjgsODUzLjQ3OEMxMjYxLjk2OCw4NTQuMzc0IDEyNjAuMzQxLDg1NS40MzIgMTI1Ny4wODUsODU2LjY1MkMxMjU3LjA4NSw4NTcuMzQ0IDEyNTUuODY1LDg1OC41NjUgMTI1My40MjMsODYwLjMxNEwxMjUxLjIyNiw4NjQuNzA5QzEyNTAuOTQxLDg2NC43MDkgMTI1MC42MTYsODY1Ljg0OCAxMjUwLjI1LDg2OC4xMjdDMTI0OS45MjQsODY4LjE2OCAxMjQ5LjY4LDg2OC42NTYgMTI0OS41MTcsODY5LjU5MkwxMjQ5Ljc2MSw4NzEuMzAxQzEyNDkuNDM2LDg3MS4zMDEgMTI0OS4yNzMsODcxLjU0NSAxMjQ5LjI3Myw4NzIuMDMzQzEyNDkuMjczLDg3Mi4zMTggMTI0OS40MzYsODczLjIxMyAxMjQ5Ljc2MSw4NzQuNzE5TDEyNDkuMjczLDg3NC45NjNDMTI0OS40MzYsODc3LjQwNCAxMjQ5LjUxNyw4NzkuMTk1IDEyNDkuNTE3LDg4MC4zMzRMMTI0OS41MTcsODgxLjc5OUMxMjQ5LjUxNyw4ODIuNjEzIDEyNDkuNDM2LDg4My44MzMgMTI0OS4yNzMsODg1LjQ2MUMxMjQ5LjU5OSw4ODUuNTAyIDEyNDkuNzYxLDg4NS42NjQgMTI0OS43NjEsODg1Ljk0OUwxMjQ5Ljc2MSw4ODYuNDM3TDEyNDkuMjczLDg4Ny4xN0wxMjQ5LjI3Myw4ODcuOTAyTDEyNDkuNzYxLDg4OC42MzVMMTI0OS43NjEsODkxLjgwOUwxMjQ5LjI3Myw4OTIuNTQxTDEyNDkuMjczLDg5My4yNzNMMTI1MC4wMDUsODk0LjQ5NEMxMjQ5LjcyMSw4OTQuNDk0IDEyNDkuNDc2LDg5Ni42OTEgMTI0OS4yNzMsOTAxLjA4NkwxMjQ5Ljc2MSw5MDIuMDYyQzEyNDkuMjczLDkwMi44NzYgMTI0OS4wMjksOTAzLjUyNyAxMjQ5LjAyOSw5MDQuMDE2TDEyNDkuMDI5LDkwNC4yNkMxMjQ5LjM5NSw5MDUuMjM2IDEyNDkuNjM5LDkwNS43MjUgMTI0OS43NjEsOTA1LjcyNUwxMjQ5LjUxNyw5MDYuMjEzQzEyNDkuNTE3LDkwOS4xODMgMTI1MC4xNjgsOTEwLjk3NCAxMjUxLjQ3LDkxMS41ODRMMTI1My45MTIsOTE1LjczNEMxMjU0LjE1Niw5MTUuNzM0IDEyNTQuOTcsOTE2LjU0OCAxMjU2LjM1Myw5MTguMTc2QzEyNTYuODAxLDkxOC4xNzYgMTI1Ny4zNyw5MTguODI3IDEyNTguMDYyLDkyMC4xMjlDMTI1OC43OTQsOTIwLjEyOSAxMjU5LjM2NCw5MjAuNDU0IDEyNTkuNzcxLDkyMS4xMDVMMTI2MC41MDMsOTIxLjEwNUwxMjYwLjk5Miw5MjAuODYxQzEyNjEuNTYxLDkyMS44MzggMTI2Mi40NTcsOTIyLjMyNiAxMjYzLjY3Nyw5MjIuMzI2QzEyNjMuNjc3LDkyMi44OTYgMTI2NS4xNDIsOTIzLjYyOCAxMjY4LjA3Miw5MjQuNTIzQzEyNjguMDcyLDkyNC44OSAxMjY5LjYxOCw5MjUuMTM0IDEyNzIuNzEsOTI1LjI1NkMxMjcyLjk5NSw5MjUuMDkzIDEyNzMuMzIxLDkyNS4wMTIgMTI3My42ODcsOTI1LjAxMkMxMjczLjY4Nyw5MjQuNjA1IDEyNzMuNjA2LDkyMy45NTQgMTI3My40NDMsOTIzLjA1OUwxMjczLjY4Nyw5MjEuMzVDMTI3My41MjQsOTE5LjgwMyAxMjczLjQ0Myw5MTguMjU3IDEyNzMuNDQzLDkxNi43MTFMMTI3My40NDMsOTE2LjQ2N0MxMjczLjQ0Myw5MTYuMzA0IDEyNzMuMzYyLDkxNi4yMjMgMTI3My4xOTksOTE2LjIyM0MxMjczLjUyNCw5MTUuNjk0IDEyNzMuNjg3LDkxNS4yODcgMTI3My42ODcsOTE1LjAwMkMxMjczLjM2Miw5MTQuNDczIDEyNzMuMTk5LDkxMy45ODUgMTI3My4xOTksOTEzLjUzN0wxMjczLjE5OSw5MTIuNTYxQzEyNzMuMTk5LDkxMi4zOTggMTI3My4yOCw5MTIuMzE2IDEyNzMuNDQzLDkxMi4zMTZDMTI3My4yOCw5MTEuODI4IDEyNzMuMTE3LDkxMS41ODQgMTI3Mi45NTUsOTExLjU4NEMxMjcwLjkyLDkxMS41ODQgMTI2OS42MTgsOTEwLjkzMyAxMjY5LjA0OCw5MDkuNjMxQzEyNjYuNzcsOTA4LjQ1MSAxMjY1LjYzLDkwNi45ODYgMTI2NS42Myw5MDUuMjM2TDEyNjUuNjMsOTAzLjI4M0wxMjY1Ljg3NSw5MDAuMzUzQzEyNjUuNzUyLDkwMC4zNTMgMTI2NS41MDgsOTAwLjEwOSAxMjY1LjE0Miw4OTkuNjIxTDEyNjUuMzg2LDg5OC40TDEyNjUuMzg2LDg5Ny42NjhDMTI2NS4zODYsODk3LjUwNSAxMjY1LjMwNSw4OTcuNDI0IDEyNjUuMTQyLDg5Ny40MjRMMTI2NS4zODYsODk2LjkzNkwxMjY1LjM4Niw4OTMuNzYyQzEyNjUuMzg2LDg5My41OTkgMTI2NS4zMDUsODkzLjUxOCAxMjY1LjE0Miw4OTMuNTE4TDEyNjUuMzg2LDg5My4wMjlMMTI2NS4zODYsODkxLjMyQzEyNjUuMzg2LDg5MS4xNTggMTI2NS4zMDUsODkxLjA3NiAxMjY1LjE0Miw4OTEuMDc2QzEyNjUuNDY4LDg5MC4wNTkgMTI2NS43MTIsODg4Ljc1NyAxMjY1Ljg3NSw4ODcuMTdDMTI2NS43MTIsODg1LjkwOSAxMjY1LjYzLDg4NC41MjUgMTI2NS42Myw4ODMuMDJMMTI2NS42Myw4ODIuNzc1QzEyNjUuNjMsODgyLjYxMyAxMjY1LjU0OSw4ODIuNTMxIDEyNjUuMzg2LDg4Mi41MzFMMTI2NS42Myw4ODIuMDQzTDEyNjUuNjMsODgxLjA2NkMxMjY1LjYzLDg4MC45MDQgMTI2NS41NDksODgwLjgyMiAxMjY1LjM4Niw4ODAuODIyQzEyNjUuNTQ5LDg4MC40OTcgMTI2NS42Myw4ODAuMjUzIDEyNjUuNjMsODgwLjA5TDEyNjUuMzg2LDg3OC4zODFDMTI2NS43MTIsODc3Ljc3IDEyNjUuODc1LDg3Ny4xMTkgMTI2NS44NzUsODc2LjQyOEMxMjY1LjU0OSw4NzQuNjM3IDEyNjUuMzg2LDg3My42NjEgMTI2NS4zODYsODczLjQ5OEMxMjY1LjcxMiw4NzIuOTY5IDEyNjUuODc1LDg3Mi40ODEgMTI2NS44NzUsODcyLjAzM0wxMjY1LjYzLDg2OS41OTJDMTI2OC42ODIsODY2LjE3NCAxMjcxLjIwNSw4NjQuNDY1IDEyNzMuMTk5LDg2NC40NjVMMTI3My40NDMsODYyLjAyM0wxMjczLjQ0Myw4NTguNjA1QzEyNzMuNDQzLDg1OC4wMzYgMTI3My41MjQsODU3LjMwMyAxMjczLjY4Nyw4NTYuNDA4QzEyNzMuNTY1LDg1NS43NTcgMTI3My40MDIsODU1LjQzMiAxMjczLjE5OSw4NTUuNDMyTDEyNzMuNjg3LDg1NC40NTVDMTI3My4zNjIsODUzLjkyNiAxMjczLjE5OSw4NTMuNDM4IDEyNzMuMTk5LDg1Mi45OUwxMjczLjE5OSw4NTIuNzQ2QzEyNzMuMTk5LDg1Mi4yOTggMTI3My4zNjIsODUxLjgxIDEyNzMuNjg3LDg1MS4yODFDMTI3My4xNTgsODUwLjk1NiAxMjcyLjY3LDg1MC43OTMgMTI3Mi4yMjIsODUwLjc5M0wxMjcxLjczNCw4NTAuNzkzQzEyNjkuOTQ0LDg1MS40NDQgMTI2OC4wNzIsODUxLjg1MSAxMjY2LjExOSw4NTIuMDE0QzEyNjYuMTE5LDg1Mi41MDIgMTI2NS45NTYsODUyLjc0NiAxMjY1LjYzLDg1Mi43NDZaIiBzdHlsZT0iZmlsbDpyZ2IoMTI4LDEyOCwxMjgpO2ZpbGwtcnVsZTpub256ZXJvOyIvPgogICAgICAgICAgICA8cGF0aCBkPSJNMTMxNi42NTYsODQ0LjY4OUMxMzE3LjQyOSw4NDUuMDE1IDEzMTguNDA1LDg0NS4xNzggMTMxOS41ODUsODQ1LjE3OEMxMzE5Ljc4OSw4NDUuMTc4IDEzMjAuNjAzLDg0NS4wOTYgMTMyMi4wMjcsODQ0LjkzNEMxMzIyLjY3OCw4NDUuMDU2IDEzMjMuMDAzLDg0NS4yMTggMTMyMy4wMDMsODQ1LjQyMkMxMzI0LjE0Myw4NDUuMjU5IDEzMjQuODc1LDg0NS4wOTYgMTMyNS4yMDEsODQ0LjkzNEwxMzI2LjkxLDg0NS4xNzhDMTMyNy4zMTcsODQ1LjE3OCAxMzI3Ljk2OCw4NDUuMDk2IDEzMjguODYzLDg0NC45MzRDMTMyOS43MTcsODQ1LjA5NiAxMzMwLjUzMSw4NDUuMTc4IDEzMzEuMzA0LDg0NS4xNzhDMTMzMi42MDYsODQ1LjE3OCAxMzMzLjI1Nyw4NDUuMDE1IDEzMzMuMjU3LDg0NC42ODlDMTMzMy44NjgsODQ1LjAxNSAxMzM0LjYsODQ1LjE3OCAxMzM1LjQ1NSw4NDUuMTc4TDEzMzUuOTQzLDg0NC45MzRMMTMzNi40MzEsODQ1LjE3OEMxMzM3LjA4Miw4NDUuMDU2IDEzMzcuNDA4LDg0NC44OTMgMTMzNy40MDgsODQ0LjY4OUwxMzM4LjYyOCw4NDQuOTM0TDEzMzkuNjA1LDg0NC45MzRDMTM0MC40MTksODQ0LjkzNCAxMzQxLjY0LDg0NS4wMTUgMTM0My4yNjcsODQ1LjE3OEwxMzQzLjI2Nyw4NDQuOTM0TDEzNDMuNzU1LDg0NS4xNzhDMTM0NC41NjksODQ1LjE3OCAxMzQ0Ljk3Niw4NDUuMDE1IDEzNDQuOTc2LDg0NC42ODlDMTM0NS45NTMsODQ1LjAxNSAxMzQ3LjE3Myw4NDUuMTc4IDEzNDguNjM4LDg0NS4xNzhDMTM0OS4xMjcsODQ1LjAxNSAxMzQ5LjM3MSw4NDQuODUyIDEzNDkuMzcxLDg0NC42ODlDMTM0OS45LDg0NS4wMTUgMTM1MC4zODgsODQ1LjE3OCAxMzUwLjgzNSw4NDUuMTc4TDEzNTEuMDgsODQ1LjE3OEwxMzUyLjU0NCw4NDQuOTM0QzEzNTIuODI5LDg0NS4wOTYgMTM1My4yMzYsODQ1LjE3OCAxMzUzLjc2NSw4NDUuMTc4TDEzNTQuNzQyLDg0NC42ODlDMTM1Ni4xMjUsODQ0Ljg1MiAxMzU3LjI2NSw4NDQuOTM0IDEzNTguMTYsODQ0LjkzNEMxMzU4LjMyMiw4NDQuOTM0IDEzNTguNDA0LDg0NC44NTIgMTM1OC40MDQsODQ0LjY4OUMxMzU5LjA1NSw4NDUuMDE1IDEzNTkuOTUsODQ1LjE3OCAxMzYxLjA4OSw4NDUuMTc4TDEzNjIuMDY2LDg0NS4xNzhDMTM2Mi4yMjksODQ1LjE3OCAxMzYyLjMxLDg0NS4wOTYgMTM2Mi4zMSw4NDQuOTM0TDEzNjIuNzk4LDg0NS4xNzhMMTM2NC45OTYsODQ1LjE3OEMxMzY1LjgwOSw4NDUuMTc4IDEzNjYuMjE2LDg0NS4wMTUgMTM2Ni4yMTYsODQ0LjY4OUwxMzY3LjE5Myw4NDUuMTc4QzEzNjguNDk1LDg0NS4wNTYgMTM2OS4xNDYsODQ0Ljg5MyAxMzY5LjE0Niw4NDQuNjg5QzEzNjkuODc4LDg0NS4wMTUgMTM3MC42OTIsODQ1LjE3OCAxMzcxLjU4Nyw4NDUuMTc4TDEzNzEuNTg3LDg0NC45MzRMMTM3Mi4wNzYsODQ1LjE3OEwxMzcyLjgwOCw4NDUuMTc4QzEzNzIuOTcxLDg0NS4xNzggMTM3My4wNTIsODQ1LjA5NiAxMzczLjA1Miw4NDQuOTM0TDEzNzMuNTQxLDg0NS4xNzhMMTM3NC43NjEsODQ1LjE3OEMxMzc1LjU3NSw4NDUuMTc4IDEzNzUuOTgyLDg0NS4wMTUgMTM3NS45ODIsODQ0LjY4OUMxMzc2LjUxMSw4NDUuMDE1IDEzNzYuOTk5LDg0NS4xNzggMTM3Ny40NDcsODQ1LjE3OEwxMzc4LjE3OSw4NDUuMTc4QzEzNzguOTkzLDg0NS4xNzggMTM3OS40LDg0NS4wMTUgMTM3OS40LDg0NC42ODlDMTM4MS41MTYsODQ1LjA1NiAxMzgyLjU3NCw4NDUuMyAxMzgyLjU3NCw4NDUuNDIyQzEzODMuMzg4LDg0NS4wOTYgMTM4My43OTQsODQ0Ljg1MiAxMzgzLjc5NCw4NDQuNjg5TDEzODQuMjgzLDg0NC45MzRMMTM4NS4wMTUsODQ0LjkzNEMxMzg1LjE3OCw4NDQuOTM0IDEzODUuMjU5LDg0NC44NTIgMTM4NS4yNTksODQ0LjY4OUMxMzg1LjY2Niw4NDQuNjg5IDEzODYuMzE3LDg0NS4zNCAxMzg3LjIxMiw4NDYuNjQzQzEzODYuODg3LDg0Ny4xNzIgMTM4Ni43MjQsODQ3LjU3OCAxMzg2LjcyNCw4NDcuODYzQzEzODYuODg3LDg0OC4zNTIgMTM4Ny4wNSw4NDguNTk2IDEzODcuMjEyLDg0OC41OTZDMTM4Ni43MjQsODQ5LjQwOSAxMzg2LjQ4LDg1MC4wNjEgMTM4Ni40OCw4NTAuNTQ5QzEzODYuNTIxLDg1MS4yIDEzODYuNjgzLDg1MS41MjUgMTM4Ni45NjgsODUxLjUyNUMxMzg2LjY0Myw4NTIuMDU0IDEzODYuNDgsODUyLjU0MyAxMzg2LjQ4LDg1Mi45OUMxMzg2LjQ4LDg1My44MDQgMTM4Ni42NDMsODU0LjIxMSAxMzg2Ljk2OCw4NTQuMjExQzEzODYuNjQzLDg1NC42OTkgMTM4Ni40OCw4NTUuMjY5IDEzODYuNDgsODU1LjkyQzEzODYuNTIxLDg1Ny4yMjIgMTM4Ni42ODMsODU3Ljg3MyAxMzg2Ljk2OCw4NTcuODczTDEzODYuNzI0LDg1OC4zNjFMMTM4Ni43MjQsODU5LjA5NEMxMzg2LjcyNCw4NTkuMjU2IDEzODYuODA2LDg1OS4zMzggMTM4Ni45NjgsODU5LjMzOEwxMzg2LjQ4LDg2MS4wNDdDMTM4Ni45NjgsODYxLjg2MSAxMzg3LjIxMiw4NjIuNjc0IDEzODcuMjEyLDg2My40ODhDMTM4Ny4yMTIsODYzLjk3NyAxMzg2Ljk2OCw4NjUuMTE2IDEzODYuNDgsODY2LjkwNkwxMzg2LjQ4LDg2Ny4xNUMxMzg2LjQ4LDg2Ny4zMTMgMTM4Ni41NjEsODY3LjM5NSAxMzg2LjcyNCw4NjcuMzk1QzEzODYuNTYxLDg2Ny43MiAxMzg2LjQ4LDg2Ny45NjQgMTM4Ni40OCw4NjguMTI3QzEzODYuODQ2LDg2OS45MTcgMTM4Ny4wOSw4NzAuODEyIDEzODcuMjEyLDg3MC44MTJMMTM4Ni40OCw4NzIuMDMzQzEzODYuNzI0LDg3My45ODYgMTM4Ni45NjgsODc0Ljk2MyAxMzg3LjIxMiw4NzQuOTYzQzEzODYuODg3LDg3NS43NzcgMTM4Ni43MjQsODc2LjQyOCAxMzg2LjcyNCw4NzYuOTE2QzEzODYuNzI0LDg3Ni45OTcgMTM4Ni44ODcsODc3Ljg5MyAxMzg3LjIxMiw4NzkuNjAyQzEzODYuODg3LDg4MC4xMzEgMTM4Ni43MjQsODgwLjUzNyAxMzg2LjcyNCw4ODAuODIyQzEzODcuMDUsODgxLjM1MSAxMzg3LjIxMiw4ODEuODM5IDEzODcuMjEyLDg4Mi4yODdDMTM4Ni43MjQsODgzLjgzMyAxMzg2LjQ4LDg4NC44MSAxMzg2LjQ4LDg4NS4yMTdMMTM4Ni43MjQsODg1LjIxN0wxMzg2LjQ4LDg4NS43MDVMMTM4Ni40OCw4ODYuMTkzQzEzODYuNTIxLDg4Ny4xMjkgMTM4Ni43NjUsODg4LjAyNCAxMzg3LjIxMiw4ODguODc5QzEzODYuODg3LDg4OS41MyAxMzg2LjcyNCw4OTAuNDI1IDEzODYuNzI0LDg5MS41NjRMMTM4Ni43MjQsODkzLjUxOEMxMzg2LjcyNCw4OTMuNjggMTM4Ni44MDYsODkzLjc2MiAxMzg2Ljk2OCw4OTMuNzYyTDEzODYuNzI0LDg5NC4yNUwxMzg2LjcyNCw4OTQuNDk0QzEzODYuNzY1LDg5NS4zMDggMTM4Ni45MjgsODk1LjcxNSAxMzg3LjIxMiw4OTUuNzE1TDEzODYuOTY4LDg5Ni4yMDNMMTM4Ni45NjgsODk3LjkxMkMxMzg2Ljk2OCw4OTguMDc1IDEzODcuMDUsODk4LjE1NiAxMzg3LjIxMiw4OTguMTU2TDEzODYuNzI0LDg5OS4xMzNMMTM4Ni45NjgsOTAwLjM1M0MxMzg2LjY0Myw5MDIuNzk1IDEzODYuNDgsOTA0LjU4NSAxMzg2LjQ4LDkwNS43MjVMMTM4Ni43MjQsOTA1LjcyNUwxMzg2LjQ4LDkwNi4yMTNDMTM4Ni42MDIsOTA2Ljg2NCAxMzg2Ljc2NSw5MDcuMTg5IDEzODYuOTY4LDkwNy4xODlDMTM4Ni42NDMsOTA3LjcxOCAxMzg2LjQ4LDkwOC4yMDcgMTM4Ni40OCw5MDguNjU0QzEzODYuODA2LDkwOS40NjggMTM4Ny4wNSw5MDkuODc1IDEzODcuMjEyLDkwOS44NzVDMTM4Ni44ODcsOTEwLjQwNCAxMzg2LjcyNCw5MTAuODkyIDEzODYuNzI0LDkxMS4zNEwxMzg2LjcyNCw5MTIuODA1QzEzODYuNzI0LDkxMi45NjcgMTM4Ni44MDYsOTEzLjA0OSAxMzg2Ljk2OCw5MTMuMDQ5TDEzODYuNzI0LDkxMy41MzdMMTM4Ni43MjQsOTE0Ljc1OEMxMzg2LjcyNCw5MTQuOTIxIDEzODYuODA2LDkxNS4wMDIgMTM4Ni45NjgsOTE1LjAwMkwxMzg2LjcyNCw5MTUuNDlDMTM4Ni44MDYsOTE3LjI4MSAxMzg2Ljk2OCw5MTguMTc2IDEzODcuMjEyLDkxOC4xNzZMMTM4Ni45NjgsOTE4LjY2NEwxMzg2Ljk2OCw5MTkuODg1QzEzODYuOTY4LDkyMC4wNDggMTM4Ny4wNSw5MjAuMTI5IDEzODcuMjEyLDkyMC4xMjlDMTM4Ni44ODcsOTIwLjY1OCAxMzg2LjcyNCw5MjEuMDY1IDEzODYuNzI0LDkyMS4zNUMxMzg3LjA1LDkyMS44NzkgMTM4Ny4yMTIsOTIyLjM2NyAxMzg3LjIxMiw5MjIuODE0QzEzODcuMjEyLDkyMy4xNCAxMzg2Ljk2OCw5MjMuNzEgMTM4Ni40OCw5MjQuNTIzQzEzODYuNjgzLDkyNS42NjMgMTM4Ni45MjgsOTI2LjIzMiAxMzg3LjIxMiw5MjYuMjMyTDEzODYuNDgsOTI4LjQzQzEzODYuNjAyLDkyOS4wODEgMTM4Ni43NjUsOTI5LjQwNiAxMzg2Ljk2OCw5MjkuNDA2QzEzODYuOTY4LDkzMC4xNzkgMTM4NS45OTIsOTMwLjgzIDEzODQuMDM5LDkzMS4zNTlMMTM4MC42MjEsOTMwLjYyN0MxMzc5LjMxOSw5MzAuNzkgMTM3OC42NjgsOTMxLjAzNCAxMzc4LjY2OCw5MzEuMzU5QzEzNzguMTM5LDkzMS4wMzQgMTM3Ny42NSw5MzAuODcxIDEzNzcuMjAzLDkzMC44NzFDMTM3Ny4wNCw5MzAuODcxIDEzNzYuOTU5LDkzMC45NTIgMTM3Ni45NTksOTMxLjExNUwxMzc1Ljk4Miw5MzAuNjI3QzEzNzUuMDA1LDkzMC43NDkgMTM3NC41MTcsOTMwLjkxMiAxMzc0LjUxNyw5MzEuMTE1TDEzNzQuMDI5LDkzMC44NzFMMTM3My43ODUsOTMwLjg3MUMxMzcyLjk3MSw5MzAuOTEyIDEzNzIuNTY0LDkzMS4wNzUgMTM3Mi41NjQsOTMxLjM1OUMxMzcyLjAzNSw5MzEuMDM0IDEzNzEuNTQ3LDkzMC44NzEgMTM3MS4wOTksOTMwLjg3MUMxMzcwLjkzNiw5MzAuODcxIDEzNzAuODU1LDkzMC45NTIgMTM3MC44NTUsOTMxLjExNUMxMzcwLjA0MSw5MzAuNzkgMTM2OS4zOSw5MzAuNjI3IDEzNjguOTAyLDkzMC42MjdMMTM2Ny45MjUsOTMxLjExNUwxMzY1LjcyOCw5MzAuODcxTDEzNjQuNTA3LDkzMS4xMTVMMTM2My4wNDMsOTMwLjg3MUMxMzYyLjU1NCw5MzEuMDM0IDEzNjIuMzEsOTMxLjE5NyAxMzYyLjMxLDkzMS4zNTlMMTM2MS44MjIsOTMxLjExNUwxMzU5LjYyNSw5MzEuMTE1QzEzNTkuNDYyLDkzMS4xMTUgMTM1OS4zOCw5MzEuMTk3IDEzNTkuMzgsOTMxLjM1OUMxMzU4Ljg1MSw5MzEuMDM0IDEzNTguMzYzLDkzMC44NzEgMTM1Ny45MTYsOTMwLjg3MUwxMzU3LjY3MSw5MzAuODcxQzEzNTcuNTA5LDkzMC44NzEgMTM1Ny40MjcsOTMwLjk1MiAxMzU3LjQyNyw5MzEuMTE1TDEzNTYuOTM5LDkzMC44NzFDMTM1Ni40MSw5MzAuODcxIDEzNTYuMDAzLDkzMC45NTIgMTM1NS43MTgsOTMxLjExNUwxMzU0LjI1Myw5MzAuODcxTDEzNTIuNzg5LDkzMC44NzFDMTM1Mi40MjIsOTMwLjg3MSAxMzUyLjA5Nyw5MzAuOTUyIDEzNTEuODEyLDkzMS4xMTVDMTM1MS41MjcsOTMwLjk1MiAxMzUxLjIwMiw5MzAuODcxIDEzNTAuODM1LDkzMC44NzFMMTM0OS42MTUsOTMwLjg3MUMxMzQ5LjQ1Miw5MzAuODcxIDEzNDkuMzcxLDkzMC45NTIgMTM0OS4zNzEsOTMxLjExNUMxMzQ5LjA0NSw5MzAuOTUyIDEzNDguODAxLDkzMC44NzEgMTM0OC42MzgsOTMwLjg3MUMxMzQ3Ljc0Myw5MzAuODcxIDEzNDYuNjA0LDkzMC43OSAxMzQ1LjIyLDkzMC42MjdDMTM0My4yNjcsOTMwLjc5IDEzNDIuMjkxLDkzMS4wMzQgMTM0Mi4yOTEsOTMxLjM1OUMxMzQxLjc2Miw5MzEuMDM0IDEzNDEuMjczLDkzMC44NzEgMTM0MC44MjYsOTMwLjg3MUwxMzM4LjYyOCw5MzAuODcxQzEzMzguNDY2LDkzMC44NzEgMTMzOC4zODQsOTMwLjk1MiAxMzM4LjM4NCw5MzEuMTE1QzEzMzguMDU5LDkzMC45NTIgMTMzNy4zMjYsOTMwLjc5IDEzMzYuMTg3LDkzMC42MjdDMTMzNC43NjMsOTMwLjc5IDEzMzMuNTQyLDkzMC44NzEgMTMzMi41MjUsOTMwLjg3MUwxMzMxLjc5Myw5MzAuODcxQzEzMzEuNjMsOTMwLjg3MSAxMzMxLjU0OCw5MzAuOTUyIDEzMzEuNTQ4LDkzMS4xMTVDMTMzMS4yNjQsOTMwLjk1MiAxMzMwLjI4Nyw5MzAuNzkgMTMyOC42MTksOTMwLjYyN0MxMzI3LjY0Miw5MzAuODcxIDEzMjcuMTU0LDkzMS4xMTUgMTMyNy4xNTQsOTMxLjM1OUwxMzI1LjQ0NSw5MzEuMTE1TDEzMjMuMDAzLDkzMS4xMTVMMTMyMi41MTUsOTMxLjM1OUMxMzIyLjUxNSw5MzEuMjM3IDEzMjIuMjcxLDkzMC45OTMgMTMyMS43ODMsOTMwLjYyN0MxMzIxLjM3Niw5MzAuODcxIDEzMjAuNDgxLDkzMS4xMTUgMTMxOS4wOTcsOTMxLjM1OUwxMzE3Ljg3Nyw5MzAuNjI3TDEzMTcuNjMyLDkzMC42MjdDMTMxNi45ODEsOTMwLjk1MiAxMzE2LjY1Niw5MzEuMTk3IDEzMTYuNjU2LDkzMS4zNTlDMTMxNi4xMjcsOTMxLjAzNCAxMzE1LjYzOSw5MzAuODcxIDEzMTUuMTkxLDkzMC44NzFMMTMxNS4xOTEsOTMxLjExNUwxMzE0LjcwMyw5MzAuODcxTDEzMTMuOTcsOTMwLjg3MUwxMzEzLjQ4Miw5MzEuMTE1QzEzMTIuOTk0LDkzMC4zODMgMTMxMi43NSw5MjkuODEzIDEzMTIuNzUsOTI5LjQwNkMxMzEyLjkxMiw5MjcuMzcyIDEzMTIuOTk0LDkyNi4xNTEgMTMxMi45OTQsOTI1Ljc0NEMxMzEyLjk5NCw5MjQuOTMgMTMxMi44MzEsOTI0LjUyMyAxMzEyLjUwNSw5MjQuNTIzQzEzMTIuODMxLDkyMy44NzIgMTMxMi45OTQsOTIzLjMwMyAxMzEyLjk5NCw5MjIuODE0TDEzMTIuNzUsOTIyLjgxNEwxMzEyLjk5NCw5MjIuMzI2QzEzMTIuOTk0LDkyMS43NTYgMTMxMi45MTIsOTIxLjAyNCAxMzEyLjc1LDkyMC4xMjlMMTMxMi45OTQsOTE4LjQyQzEzMTIuODMxLDkxNi44NzQgMTMxMi43NSw5MTUuMzI3IDEzMTIuNzUsOTEzLjc4MUwxMzEyLjc1LDkxMy41MzdDMTMxMi43NSw5MTMuMzc0IDEzMTIuNjY4LDkxMy4yOTMgMTMxMi41MDUsOTEzLjI5M0MxMzEyLjgzMSw5MTIuNzY0IDEzMTIuOTk0LDkxMi4zNTcgMTMxMi45OTQsOTEyLjA3MkMxMzEyLjY2OCw5MTEuNTQzIDEzMTIuNTA1LDkxMS4xMzYgMTMxMi41MDUsOTEwLjg1MkwxMzEyLjc1LDkwNy40MzRMMTMxMi41MDUsOTA3LjQzNEMxMzEyLjgzMSw5MDYuOTA1IDEzMTIuOTk0LDkwNi40MTYgMTMxMi45OTQsOTA1Ljk2OUwxMzEyLjk5NCw5MDMuNzcxQzEzMTIuOTk0LDkwMi45NTggMTMxMi44MzEsOTAyLjU1MSAxMzEyLjUwNSw5MDIuNTUxTDEzMTIuNzUsOTAyLjA2MkMxMzEyLjc1LDkwMS40OTMgMTMxMi42NjgsOTAwLjc2IDEzMTIuNTA1LDg5OS44NjVDMTMxMi45OTQsODk5LjAxMSAxMzEzLjIzOCw4OTguMTk3IDEzMTMuMjM4LDg5Ny40MjRDMTMxMy4yMzgsODk3LjI2MSAxMzEzLjE1Niw4OTcuMTggMTMxMi45OTQsODk3LjE4TDEzMTMuMjM4LDg5Ni42OTFMMTMxMy4yMzgsODk1Ljk1OUMxMzEyLjkxMiw4OTUuMzA4IDEzMTIuNjY4LDg5NC45ODIgMTMxMi41MDUsODk0Ljk4MkwxMzEyLjc1LDg5NC40OTRMMTMxMi43NSw4OTMuNzYyQzEzMTIuNzUsODkzLjU5OSAxMzEyLjY2OCw4OTMuNTE4IDEzMTIuNTA1LDg5My41MThDMTMxMi45OTQsODkyLjQ2IDEzMTMuMjM4LDg5MS43MjcgMTMxMy4yMzgsODkxLjMyTDEzMTMuMjM4LDg5MS4wNzZDMTMxMi45MTIsODkwLjQyNSAxMzEyLjY2OCw4OTAuMSAxMzEyLjUwNSw4OTAuMUMxMzEyLjgzMSw4ODkuNTcxIDEzMTIuOTk0LDg4OS4wODIgMTMxMi45OTQsODg4LjYzNUwxMzEyLjk5NCw4ODcuNjU4QzEzMTIuOTk0LDg4Ny4wODkgMTMxMi45MTIsODg2LjM1NiAxMzEyLjc1LDg4NS40NjFDMTMxMi45MTIsODg1LjIxNyAxMzEyLjk5NCw4ODQuNzI4IDEzMTIuOTk0LDg4My45OTZMMTMxMi43NSw4ODMuOTk2TDEzMTIuOTk0LDg4My41MDhMMTMxMi45OTQsODgzLjI2NEMxMzEyLjk5NCw4ODIuMTI0IDEzMTIuODMxLDg4MS41NTUgMTMxMi41MDUsODgxLjU1NUMxMzEyLjgzMSw4ODAuNzQxIDEzMTMuMDc1LDg4MC4zMzQgMTMxMy4yMzgsODgwLjMzNEwxMzEyLjk5NCw4NzkuODQ2TDEzMTIuOTk0LDg3OC4xMzdDMTMxMi45OTQsODc3Ljk3NCAxMzEyLjgzMSw4NzcuMzIzIDEzMTIuNTA1LDg3Ni4xODRDMTMxMi42MjcsODc1LjIwNyAxMzEyLjg3Miw4NzQuNzE5IDEzMTMuMjM4LDg3NC43MTlDMTMxMi45MTIsODczLjkwNSAxMzEyLjY2OCw4NzMuNDk4IDEzMTIuNTA1LDg3My40OThDMTMxMi44MzEsODcyLjY0NCAxMzEyLjk5NCw4NzEuOTkyIDEzMTIuOTk0LDg3MS41NDVDMTMxMi44MzEsODcxLjA1NyAxMzEyLjY2OCw4NzAuODEyIDEzMTIuNTA1LDg3MC44MTJDMTMxMi44MzEsODcwLjI4NCAxMzEyLjk5NCw4NjkuODc3IDEzMTIuOTk0LDg2OS41OTJMMTMxMi43NSw4NjguNjE1TDEzMTIuOTk0LDg2OC4xMjdMMTMxMi41MDUsODY2LjkwNkMxMzEyLjYyNyw4NjYuMjU1IDEzMTIuNzksODY1LjkzIDEzMTIuOTk0LDg2NS45M0wxMzEyLjc1LDg2NC45NTNMMTMxMi45OTQsODYyLjUxMkMxMzEyLjgzMSw4NjIuMDIzIDEzMTIuNjY4LDg2MS43NzkgMTMxMi41MDUsODYxLjc3OUwxMzEyLjc1LDg1OC44NUwxMzEyLjc1LDg1NS42NzZDMTMxMi43NSw4NTUuMTA2IDEzMTIuODMxLDg1NC4zNzQgMTMxMi45OTQsODUzLjQ3OEMxMzEyLjg3Miw4NTIuODI3IDEzMTIuNzA5LDg1Mi41MDIgMTMxMi41MDUsODUyLjUwMkwxMzEyLjk5NCw4NTEuNTI1QzEzMTIuNjY4LDg1MC45OTYgMTMxMi41MDUsODUwLjUwOCAxMzEyLjUwNSw4NTAuMDYxTDEzMTIuNTA1LDg0OS44MTZMMTMxMi45OTQsODQ4LjEwN0wxMzEyLjUwNSw4NDcuMTMxQzEzMTIuNzUsODQ3LjEzMSAxMzEzLjIzOCw4NDYuMzk4IDEzMTMuOTcsODQ0LjkzNEwxMzE0LjQ1OSw4NDQuOTM0TDEzMTUuNjc5LDg0NS4xNzhDMTMxNi4zMyw4NDUuMDU2IDEzMTYuNjU2LDg0NC44OTMgMTMxNi42NTYsODQ0LjY4OVpNMTM2MC44NDUsODU5LjA5NEMxMzYwLjg0NSw4NTkuOTA4IDEzNjEuMDA4LDg2MC4zMTQgMTM2MS4zMzQsODYwLjMxNEMxMzYxLjEzLDg2MS43MzkgMTM2MC44ODYsODYyLjYzNCAxMzYwLjYwMSw4NjNDMTM2MC43NjQsODY2LjQ5OSAxMzYwLjg0NSw4NjkuMDIyIDEzNjAuODQ1LDg3MC41NjhDMTM2MC44NDUsODcwLjkzNSAxMzYwLjc2NCw4NzEuODMgMTM2MC42MDEsODczLjI1NEMxMzYwLjc2NCw4NzQuMzkzIDEzNjAuOTI3LDg3NC45NjMgMTM2MS4wODksODc0Ljk2M0wxMzYwLjg0NSw4NzUuNDUxTDEzNjAuODQ1LDg4MS4wNjZDMTM2MC44ODYsODgzLjgzMyAxMzYxLjA0OSw4ODUuMjE3IDEzNjEuMzM0LDg4NS4yMTdDMTM2MC44NDUsODg2LjUxOSAxMzYwLjYwMSw4ODcuMjUxIDEzNjAuNjAxLDg4Ny40MTRDMTM2MC43NjQsODg4LjgzOCAxMzYwLjg0NSw4ODkuNzMzIDEzNjAuODQ1LDg5MC4xTDEzNjAuNjAxLDg5MS41NjRMMTM2MC4zNTcsODkxLjU2NEMxMzU5LjIxOCw4OTAuNDI1IDEzNTguNjQ4LDg4OS4yMDQgMTM1OC42NDgsODg3LjkwMkMxMzU3LjEwMiw4ODcuMjExIDEzNTUuOTYyLDg4NS41MDIgMTM1NS4yMyw4ODIuNzc1QzEzNTQuNzAxLDg4Mi43NzUgMTM1NC4yMTMsODgyLjEyNCAxMzUzLjc2NSw4ODAuODIyQzEzNTIuOTkyLDg4MC41NzggMTM1Mi4zNDEsODc5LjQzOSAxMzUxLjgxMiw4NzcuNDA0TDEzNTAuNTkxLDg3Ny4xNkwxMzUwLjU5MSw4NzUuOTM5QzEzNTAuMDIyLDg3NC41MTUgMTM0OC45NjQsODczLjIxMyAxMzQ3LjQxOCw4NzIuMDMzQzEzNDcuNDE4LDg3MC4zMjQgMTM0Ni4zNiw4NjguNDUyIDEzNDQuMjQ0LDg2Ni40MThMMTM0NC4yNDQsODY1LjkzTDEzNDMuNzU1LDg2NS45M0wxMzQ0LDg2Ni45MDZMMTM0My43NTUsODY3Ljg4M0MxMzQ0LjE2Miw4NjkuNTEgMTM0NC40MDYsODcwLjMyNCAxMzQ0LjQ4OCw4NzAuMzI0TDEzNDMuNzU1LDg3MS41NDVDMTM0NCw4NzMuNDk4IDEzNDQuMjQ0LDg3NC40NzUgMTM0NC40ODgsODc0LjQ3NUMxMzQ0LjE2Miw4NzUuMjg4IDEzNDQsODc1LjkzOSAxMzQ0LDg3Ni40MjhDMTM0NC4zMjUsODc4LjEzNyAxMzQ0LjQ4OCw4NzkuMDMyIDEzNDQuNDg4LDg3OS4xMTNDMTM0NC4xNjIsODc5LjY0MiAxMzQ0LDg4MC4wNDkgMTM0NCw4ODAuMzM0QzEzNDQuMzI1LDg4MC44NjMgMTM0NC40ODgsODgxLjM1MSAxMzQ0LjQ4OCw4ODEuNzk5QzEzNDQsODgzLjM0NSAxMzQzLjc1NSw4ODQuMzIyIDEzNDMuNzU1LDg4NC43MjhMMTM0NCw4ODQuNzI4TDEzNDMuNzU1LDg4NS4yMTdMMTM0My43NTUsODg1LjcwNUMxMzQzLjc5Niw4ODYuNjQxIDEzNDQuMDQsODg3LjUzNiAxMzQ0LjQ4OCw4ODguMzkxQzEzNDQuMTYyLDg4OS4wNDIgMTM0NCw4ODkuOTM3IDEzNDQsODkxLjA3NkwxMzQ0LDg5Mi4yOTdMMTM0NC4yNDQsODkzLjc2MkwxMzQ0LDg5NC4yNUMxMzQ0LjEyMiw4OTQuOTQyIDEzNDUuMTgsODk2LjQ4OCAxMzQ3LjE3Myw4OTguODg5QzEzNDcuMTczLDg5OS42MjEgMTM0OC4zMTMsOTAxLjQ5MyAxMzUwLjU5MSw5MDQuNTA0QzEzNTEuMjgzLDkwNi4wMDkgMTM1Mi42NjcsOTA3Ljk2MyAxMzU0Ljc0Miw5MTAuMzYzQzEzNTQuNzQyLDkxMS42NjUgMTM1NS4wNjcsOTEyLjMxNiAxMzU1LjcxOCw5MTIuMzE2QzEzNTYuMTI1LDkxMi4zMTYgMTM1Ni40NTEsOTEyLjk2NyAxMzU2LjY5NSw5MTQuMjdDMTM1Ny4wMiw5MTQuMjcgMTM1OC40ODUsOTE2LjQ2NyAxMzYxLjA4OSw5MjAuODYxQzEzNjMuNTcyLDkyMy45NTQgMTM2NS4zNjIsOTI1LjUgMTM2Ni40Niw5MjUuNUMxMzY2LjgyNyw5MjUuNSAxMzY3LjcyMiw5MjUuNTgxIDEzNjkuMTQ2LDkyNS43NDRDMTM3My44NjYsOTI0LjM2MSAxMzc2LjIyNiw5MjMuMDU5IDEzNzYuMjI2LDkyMS44MzhDMTM3Ni43NTUsOTIxLjgzOCAxMzc3LjA4MSw5MjAuNTM2IDEzNzcuMjAzLDkxNy45MzJMMTM3Ni4yMjYsOTEzLjI5M0MxMzc2Ljg3Nyw5MTIuMzE2IDEzNzcuMjAzLDkxMS40MjEgMTM3Ny4yMDMsOTEwLjYwN0wxMzc3LjIwMyw5MTAuMzYzQzEzNzYuNzE0LDkwOS43MTIgMTM3Ni40Nyw5MDkuMjI0IDEzNzYuNDcsOTA4Ljg5OEMxMzc2Ljc5Niw5MDguMzY5IDEzNzYuOTU5LDkwNy45NjMgMTM3Ni45NTksOTA3LjY3OEwxMzc2LjcxNCw5MDUuOTY5QzEzNzcuMDQsOTA1Ljk2OSAxMzc3LjIwMyw5MDUuODA2IDEzNzcuMjAzLDkwNS40OEMxMzc2Ljg3Nyw5MDQuMyAxMzc2LjcxNCw5MDMuNjQ5IDEzNzYuNzE0LDkwMy41MjdDMTM3Ni43MTQsOTAyLjYzMiAxMzc2Ljg3Nyw5MDEuNDExIDEzNzcuMjAzLDg5OS44NjVDMTM3Ny4wNCw4OTcuOTEyIDEzNzYuNzk2LDg5Ni41MjkgMTM3Ni40Nyw4OTUuNzE1QzEzNzYuNjMzLDg5My42NCAxMzc2Ljg3Nyw4OTIuMDEyIDEzNzcuMjAzLDg5MC44MzJMMTM3Ni4yMjYsODg3LjE3QzEzNzYuNDcsODg3LjE3IDEzNzYuNzk2LDg4Ni44NDQgMTM3Ny4yMDMsODg2LjE5M0MxMzc2Ljg3Nyw4ODMuNzUyIDEzNzYuNzE0LDg4Mi4xMjQgMTM3Ni43MTQsODgxLjMxMUMxMzc3LjA0LDg4MS4zMTEgMTM3Ny4yMDMsODgxLjA2NiAxMzc3LjIwMyw4ODAuNTc4TDEzNzYuOTU5LDg3OS4zNTdDMTM3Ny4xMjEsODc4LjcwNiAxMzc3LjIwMyw4NzguMDU1IDEzNzcuMjAzLDg3Ny40MDRDMTM3Ni44NzcsODc3LjQwNCAxMzc2LjcxNCw4NzcuMjQyIDEzNzYuNzE0LDg3Ni45MTZMMTM3Ni43MTQsODc2LjY3MkwxMzc3LjIwMyw4NzUuOTM5TDEzNzcuMjAzLDg3NS42OTVDMTM3Ni43MTQsODczLjcwMSAxMzc2LjQ3LDg3Mi4zMTggMTM3Ni40Nyw4NzEuNTQ1TDEzNzcuMjAzLDg3MC4zMjRMMTM3Ny4yMDMsODY5LjgzNkwxMzc2LjcxNCw4NjkuMTAzTDEzNzcuMjAzLDg2OC4zNzFMMTM3Ny4yMDMsODY3Ljg4M0wxMzc2LjcxNCw4NjcuMTVMMTM3Ni43MTQsODY2LjY2MkwxMzc3LjIwMyw4NjUuOTNMMTM3Ny4yMDMsODY1LjY4NkMxMzc3LjIwMyw4NjQuODcyIDEzNzcuMDQsODY0LjQ2NSAxMzc2LjcxNCw4NjQuNDY1QzEzNzYuODc3LDg2Mi4wMjMgMTM3Ni45NTksODYwLjIzMyAxMzc2Ljk1OSw4NTkuMDk0TDEzNzYuOTU5LDg1Ni42NTJDMTM3Ni4xMDQsODUzLjU2IDEzNzQuODgzLDg1Mi4wMTQgMTM3My4yOTYsODUyLjAxNEMxMzczLjI5Niw4NTEuNDg1IDEzNzIuODksODUwLjk5NiAxMzcyLjA3Niw4NTAuNTQ5TDEzNzEuODMyLDg1MC41NDlDMTM3MS4zMDMsODUwLjU0OSAxMzcwLjg5Niw4NTAuNjMgMTM3MC42MTEsODUwLjc5M0wxMzY5LjM5LDg1MC41NDlDMTM2NS4zNjIsODUwLjU0OSAxMzYyLjU5NSw4NTIuNDIxIDEzNjEuMDg5LDg1Ni4xNjRMMTM2MC44NDUsODU5LjA5NFpNMTMyMS41MzksODU0Ljk0M0wxMzIxLjUzOSw4NTUuOTJDMTMyMS41MzksODU3Ljc1MSAxMzIxLjYyLDg2MC4xMTEgMTMyMS43ODMsODYzQzEzMjEuMjk0LDg2My44MTQgMTMyMS4wNSw4NjQuNDY1IDEzMjEuMDUsODY0Ljk1M0wxMzIxLjA1LDg2NS45M0MxMzIxLjIxMyw4NjcuMDI4IDEzMjEuNDU3LDg2Ny41OTggMTMyMS43ODMsODY3LjYzOUMxMzIxLjQ1Nyw4NjguMTY4IDEzMjEuMjk0LDg2OC42NTYgMTMyMS4yOTQsODY5LjEwM0MxMzIxLjI5NCw4NjkuNTEgMTMyMS41MzksODcwLjQ4NyAxMzIyLjAyNyw4NzIuMDMzQzEzMjIuMDI3LDg3Mi41NjIgMTMyMS43MDEsODczLjI5NSAxMzIxLjA1LDg3NC4yM0wxMzIxLjA1LDg3NC43MTlMMTMyMS41MzksODc1LjQ1MUMxMzIxLjIxMyw4NzcuNDg2IDEzMjEuMDUsODc4LjcwNiAxMzIxLjA1LDg3OS4xMTNDMTMyMS4zNzYsODc5LjI3NiAxMzIxLjYyLDg3OS4zNTcgMTMyMS43ODMsODc5LjM1N0wxMzIxLjUzOSw4ODEuNTU1TDEzMjEuNzgzLDg4NC40ODRDMTMyMS40NTcsODg1LjA5NSAxMzIxLjI5NCw4ODUuNzQ2IDEzMjEuMjk0LDg4Ni40MzdDMTMyMS43ODMsODg3LjA0OCAxMzIyLjAyNyw4ODcuNTM2IDEzMjIuMDI3LDg4Ny45MDJDMTMyMS4zNzYsODg4Ljg3OSAxMzIxLjA1LDg4OS42MTEgMTMyMS4wNSw4OTAuMUMxMzIxLjA1LDg5MC4zNDQgMTMyMS4zNzYsODkwLjY2OSAxMzIyLjAyNyw4OTEuMDc2QzEzMjEuNTM5LDg5MS43MjcgMTMyMS4yMTMsODkzLjI3MyAxMzIxLjA1LDg5NS43MTVMMTMyMi4yNzEsODk2LjQ0N0wxMzIxLjUzOSw4OTcuNjY4TDEzMjEuNTM5LDg5OS44NjVDMTMyMS41MzksOTAwLjAyOCAxMzIxLjYyLDkwMC4xMDkgMTMyMS43ODMsOTAwLjEwOUMxMzIxLjQ1Nyw5MDAuNTk4IDEzMjEuMjk0LDkwMS4xNjcgMTMyMS4yOTQsOTAxLjgxOEMxMzIxLjI5NCw5MDMuMTIgMTMyMS40MzcsOTAzLjc3MSAxMzIxLjcyMiw5MDMuNzcxTDEzMjEuNDc4LDkwNS4yMzZDMTMyMS40NzgsOTA2LjAwOSAxMzIxLjU1OSw5MDYuODIzIDEzMjEuNzIyLDkwNy42NzhDMTMyMS40MzcsOTEwLjIgMTMyMS4yOTQsOTEyLjIzNSAxMzIxLjI5NCw5MTMuNzgxTDEzMjEuNTM5LDkxMy43ODFMMTMyMS4yOTQsOTE0LjI3TDEzMjEuMjk0LDkxNC41MTRDMTMyMS40NTcsOTE1LjYxMiAxMzIxLjcwMSw5MTYuMTgyIDEzMjIuMDI3LDkxNi4yMjNDMTMyMi4wMjcsOTE2LjM4NSAxMzIxLjcwMSw5MTYuODc0IDEzMjEuMDUsOTE3LjY4N0wxMzIxLjA1LDkxNy45MzJDMTMyMS4wNSw5MTguMjk4IDEzMjEuMTMyLDkxOC42MjMgMTMyMS4yOTQsOTE4LjkwOEMxMzIxLjEzMiw5MTkuMTkzIDEzMjEuMDUsOTE5LjUxOSAxMzIxLjA1LDkxOS44ODVDMTMyMS4wNSw5MjAuOTk1IDEzMjEuNzgzLDkyMi4wNjQgMTMyMy4yNDgsOTIzLjA5MkMxMzI1LjQ4Niw5MjQuODE5IDEzMjcuMTk1LDkyNS42ODMgMTMyOC4zNzUsOTI1LjY4M0wxMzI5LjM1MSw5MjUuNjgzQzEzMzQuMjM0LDkyNC40NDYgMTMzNi42NzUsOTIzLjU2OCAxMzM2LjY3NSw5MjMuMDQ5TDEzMzYuNjc1LDkyMi41N0wxMzM2LjQzMSw5MjEuMzVDMTMzNy4wODIsOTIxLjM1IDEzMzcuNDA4LDkyMC4zNzMgMTMzNy40MDgsOTE4LjQyTDEzMzcuNDA4LDkxNi40NjdDMTMzNy40MDgsOTE2LjMwNCAxMzM3LjMyNiw5MTYuMjIzIDEzMzcuMTY0LDkxNi4yMjNDMTMzNy40ODksOTE1LjY5NCAxMzM3LjY1Miw5MTUuMjg3IDEzMzcuNjUyLDkxNS4wMDJDMTMzNy4zMjYsOTE0LjQ3MyAxMzM3LjE2NCw5MTQuMDY2IDEzMzcuMTY0LDkxMy43ODFMMTMzNy40MDgsOTEwLjM2M0wxMzM3LjE2NCw5MTAuMzYzTDEzMzcuNDA4LDkwOS44NzVMMTMzNy40MDgsOTA5LjM4N0MxMzM3LjQwOCw5MDguODU4IDEzMzcuMzI2LDkwOC40NTEgMTMzNy4xNjQsOTA4LjE2NkwxMzM3LjQwOCw5MDYuNzAxTDEzMzcuMTY0LDkwNS40OEwxMzM3LjQwOCw5MDQuMjZDMTMzNy40MDgsOTA0LjEzOCAxMzM3LjMyNiw5MDMuNjQ5IDEzMzcuMTY0LDkwMi43OTVDMTMzNy40ODksOTAyLjI2NiAxMzM3LjY1Miw5MDEuNzc4IDEzMzcuNjUyLDkwMS4zM0wxMzM3LjY1Miw4OTkuNjIxQzEzMzcuNjUyLDg5OS40MTggMTMzNy40ODksODk4LjUyMiAxMzM3LjE2NCw4OTYuOTM2TDEzMzcuMTY0LDg5Ni42OTFMMTMzNy44OTYsODk0LjI1TDEzMzcuODk2LDg5NC4wMDZDMTMzNy41NzEsODkzLjM1NSAxMzM3LjMyNiw4OTMuMDI5IDEzMzcuMTY0LDg5My4wMjlMMTMzNy42NTIsODkyLjA1M0wxMzM3LjQwOCw4ODguNjM1TDEzMzcuNjUyLDg4Ni45MjZMMTMzNy40MDgsODg2LjkyNkwxMzM3LjY1Miw4ODYuNDM3QzEzMzcuNjUyLDg4Ni4xMTIgMTMzNy40ODksODg1LjI5OCAxMzM3LjE2NCw4ODMuOTk2QzEzMzcuMjg2LDg4My45OTYgMTMzNy41Myw4ODMuNzUyIDEzMzcuODk2LDg4My4yNjRMMTMzNy42NTIsODgyLjc3NUwxMzM3LjY1Miw4ODEuMDY2QzEzMzcuNjUyLDg4MC45MDQgMTMzNy40ODksODgwLjI1MyAxMzM3LjE2NCw4NzkuMTEzQzEzMzcuMjg2LDg3OC4xMzcgMTMzNy41Myw4NzcuNjQ4IDEzMzcuODk2LDg3Ny42NDhDMTMzNy41NzEsODc2LjgzNSAxMzM3LjMyNiw4NzYuNDI4IDEzMzcuMTY0LDg3Ni40MjhDMTMzNy40ODksODc1LjU3MyAxMzM3LjY1Miw4NzQuOTIyIDEzMzcuNjUyLDg3NC40NzVDMTMzNy40ODksODczLjk4NiAxMzM3LjMyNiw4NzMuNzQyIDEzMzcuMTY0LDg3My43NDJDMTMzNy40ODksODczLjIxMyAxMzM3LjY1Miw4NzIuODA2IDEzMzcuNjUyLDg3Mi41MjFMMTMzNy40MDgsODcxLjU0NUwxMzM3LjY1Miw4NzEuMDU3TDEzMzcuMTY0LDg2OS44MzZDMTMzNy4yODYsODY5LjE4NSAxMzM3LjQ0OCw4NjguODU5IDEzMzcuNjUyLDg2OC44NTlMMTMzNy40MDgsODY3Ljg4M0wxMzM3LjY1Miw4NjUuNDQxQzEzMzcuNDg5LDg2NC45NTMgMTMzNy4zMjYsODY0LjcwOSAxMzM3LjE2NCw4NjQuNzA5TDEzMzcuNDA4LDg2MS43NzlMMTMzNy40MDgsODU4LjYwNUMxMzM3LjQwOCw4NTguMDM2IDEzMzcuNDg5LDg1Ny4zMDMgMTMzNy42NTIsODU2LjQwOEMxMzM1LjQ5NSw4NTIuNjY1IDEzMzMuMzc5LDg1MC43OTMgMTMzMS4zMDQsODUwLjc5M0wxMzMwLjA4NCw4NTAuNzkzQzEzMjkuNzE3LDg1MC43OTMgMTMyOS4zOTIsODUwLjg3NCAxMzI5LjEwNyw4NTEuMDM3QzEzMjguODIyLDg1MC44NzQgMTMyOC40OTcsODUwLjc5MyAxMzI4LjEzLDg1MC43OTNDMTMyNC41NSw4NTEuODEgMTMyMi43NTksODUyLjc4NyAxMzIyLjc1OSw4NTMuNzIzQzEzMjIuNzU5LDg1NC4wMDcgMTMyMi4zNTIsODU0LjQxNCAxMzIxLjUzOSw4NTQuOTQzWiIgc3R5bGU9ImZpbGw6cmdiKDEyOCwxMjgsMTI4KTtmaWxsLXJ1bGU6bm9uemVybzsiLz4KICAgICAgICAgICAgPHBhdGggZD0iTTEzODguMTI4LDg0NC42ODlDMTM4OC45MDEsODQ1LjAxNSAxMzg5Ljg3OCw4NDUuMTc4IDEzOTEuMDU4LDg0NS4xNzhDMTM5MS4yNjEsODQ1LjE3OCAxMzkyLjA3NSw4NDUuMDk2IDEzOTMuNDk5LDg0NC45MzRDMTM5NC4xNSw4NDUuMDU2IDEzOTQuNDc2LDg0NS4yMTggMTM5NC40NzYsODQ1LjQyMkMxMzk1LjYxNSw4NDUuMjU5IDEzOTYuMzQ3LDg0NS4wOTYgMTM5Ni42NzMsODQ0LjkzNEwxMzk4LjM4Miw4NDUuMTc4QzEzOTguNzg5LDg0NS4xNzggMTM5OS40NCw4NDUuMDk2IDE0MDAuMzM1LDg0NC45MzRDMTQwMS4xOSw4NDUuMDk2IDE0MDIuMDAzLDg0NS4xNzggMTQwMi43NzYsODQ1LjE3OEMxNDA0LjA3OSw4NDUuMTc4IDE0MDQuNzMsODQ1LjAxNSAxNDA0LjczLDg0NC42ODlDMTQwNS4zNCw4NDUuMDE1IDE0MDYuMDcyLDg0NS4xNzggMTQwNi45MjcsODQ1LjE3OEwxNDA3LjQxNSw4NDQuOTM0TDE0MDcuOTAzLDg0NS4xNzhDMTQwOC41NTQsODQ1LjA1NiAxNDA4Ljg4LDg0NC44OTMgMTQwOC44OCw4NDQuNjg5TDE0MTAuMTAxLDg0NC45MzRMMTQxMS4wNzcsODQ0LjkzNEMxNDExLjg5MSw4NDQuOTM0IDE0MTMuMTEyLDg0NS4wMTUgMTQxNC43MzksODQ1LjE3OEwxNDE0LjczOSw4NDQuOTM0TDE0MTUuMjI4LDg0NS4xNzhDMTQxNi4wNDEsODQ1LjE3OCAxNDE2LjQ0OCw4NDUuMDE1IDE0MTYuNDQ4LDg0NC42ODlDMTQxNy40MjUsODQ1LjAxNSAxNDE4LjY0Niw4NDUuMTc4IDE0MjAuMTEsODQ1LjE3OEMxNDIwLjU5OSw4NDUuMDE1IDE0MjAuODQzLDg0NC44NTIgMTQyMC44NDMsODQ0LjY4OUMxNDIxLjM3Miw4NDUuMDE1IDE0MjEuODYsODQ1LjE3OCAxNDIyLjMwOCw4NDUuMTc4TDE0MjIuNTUyLDg0NS4xNzhMMTQyNC4wMTcsODQ0LjkzNEMxNDI0LjMwMSw4NDUuMDk2IDE0MjQuNzA4LDg0NS4xNzggMTQyNS4yMzcsODQ1LjE3OEwxNDI2LjIxNCw4NDQuNjg5QzE0MjcuNTk3LDg0NC44NTIgMTQyOC43MzcsODQ0LjkzNCAxNDI5LjYzMiw4NDQuOTM0QzE0MjkuNzk1LDg0NC45MzQgMTQyOS44NzYsODQ0Ljg1MiAxNDI5Ljg3Niw4NDQuNjg5QzE0MzAuNTI3LDg0NS4wMTUgMTQzMS40MjIsODQ1LjE3OCAxNDMyLjU2Miw4NDUuMTc4TDE0MzMuNTM4LDg0NS4xNzhDMTQzMy43MDEsODQ1LjE3OCAxNDMzLjc4Miw4NDUuMDk2IDE0MzMuNzgyLDg0NC45MzRMMTQzNC4yNzEsODQ1LjE3OEwxNDM2LjQ2OCw4NDUuMTc4QzE0MzcuMjgyLDg0NS4xNzggMTQzNy42ODksODQ1LjAxNSAxNDM3LjY4OSw4NDQuNjg5TDE0MzguNjY1LDg0NS4xNzhDMTQzOS45NjcsODQ1LjA1NiAxNDQwLjYxOCw4NDQuODkzIDE0NDAuNjE4LDg0NC42ODlDMTQ0MS4zNTEsODQ1LjAxNSAxNDQyLjE2NCw4NDUuMTc4IDE0NDMuMDYsODQ1LjE3OEwxNDQzLjA2LDg0NC45MzRMMTQ0My41NDgsODQ1LjE3OEwxNDQ0LjI4LDg0NS4xNzhDMTQ0NC40NDMsODQ1LjE3OCAxNDQ0LjUyNCw4NDUuMDk2IDE0NDQuNTI0LDg0NC45MzRMMTQ0NS4wMTMsODQ1LjE3OEwxNDQ2LjIzMyw4NDUuMTc4QzE0NDcuMDQ3LDg0NS4xNzggMTQ0Ny40NTQsODQ1LjAxNSAxNDQ3LjQ1NCw4NDQuNjg5QzE0NDcuOTgzLDg0NS4wMTUgMTQ0OC40NzEsODQ1LjE3OCAxNDQ4LjkxOSw4NDUuMTc4TDE0NDkuNjUxLDg0NS4xNzhDMTQ1MC40NjUsODQ1LjE3OCAxNDUwLjg3Miw4NDUuMDE1IDE0NTAuODcyLDg0NC42ODlDMTQ1Mi45ODgsODQ1LjA1NiAxNDU0LjA0Niw4NDUuMyAxNDU0LjA0Niw4NDUuNDIyQzE0NTQuODYsODQ1LjA5NiAxNDU1LjI2Nyw4NDQuODUyIDE0NTUuMjY3LDg0NC42ODlMMTQ1NS43NTUsODQ0LjkzNEwxNDU2LjQ4Nyw4NDQuOTM0QzE0NTYuNjUsODQ0LjkzNCAxNDU2LjczMSw4NDQuODUyIDE0NTYuNzMxLDg0NC42ODlDMTQ1Ny4xMzgsODQ0LjY4OSAxNDU3Ljc4OSw4NDUuMzQgMTQ1OC42ODUsODQ2LjY0M0MxNDU4LjM1OSw4NDcuMTcyIDE0NTguMTk2LDg0Ny41NzggMTQ1OC4xOTYsODQ3Ljg2M0MxNDU4LjM1OSw4NDguMzUyIDE0NTguNTIyLDg0OC41OTYgMTQ1OC42ODUsODQ4LjU5NkMxNDU4LjE5Niw4NDkuNDA5IDE0NTcuOTUyLDg1MC4wNjEgMTQ1Ny45NTIsODUwLjU0OUMxNDU3Ljk5Myw4NTEuMiAxNDU4LjE1Niw4NTEuNTI1IDE0NTguNDQsODUxLjUyNUMxNDU4LjExNSw4NTIuMDU0IDE0NTcuOTUyLDg1Mi41NDMgMTQ1Ny45NTIsODUyLjk5QzE0NTcuOTUyLDg1My44MDQgMTQ1OC4xMTUsODU0LjIxMSAxNDU4LjQ0LDg1NC4yMTFDMTQ1OC4xMTUsODU0LjY5OSAxNDU3Ljk1Miw4NTUuMjY5IDE0NTcuOTUyLDg1NS45MkMxNDU3Ljk5Myw4NTcuMjIyIDE0NTguMTU2LDg1Ny44NzMgMTQ1OC40NCw4NTcuODczTDE0NTguMTk2LDg1OC4zNjFMMTQ1OC4xOTYsODU5LjA5NEMxNDU4LjE5Niw4NTkuMjU2IDE0NTguMjc4LDg1OS4zMzggMTQ1OC40NCw4NTkuMzM4TDE0NTcuOTUyLDg2MS4wNDdDMTQ1OC40NCw4NjEuODYxIDE0NTguNjg1LDg2Mi42NzQgMTQ1OC42ODUsODYzLjQ4OEMxNDU4LjY4NSw4NjMuOTc3IDE0NTguNDQsODY1LjExNiAxNDU3Ljk1Miw4NjYuOTA2TDE0NTcuOTUyLDg2Ny4xNUMxNDU3Ljk1Miw4NjcuMzEzIDE0NTguMDM0LDg2Ny4zOTUgMTQ1OC4xOTYsODY3LjM5NUMxNDU4LjAzNCw4NjcuNzIgMTQ1Ny45NTIsODY3Ljk2NCAxNDU3Ljk1Miw4NjguMTI3QzE0NTguMzE4LDg2OS45MTcgMTQ1OC41NjMsODcwLjgxMiAxNDU4LjY4NSw4NzAuODEyTDE0NTcuOTUyLDg3Mi4wMzNDMTQ1OC4xOTYsODczLjk4NiAxNDU4LjQ0LDg3NC45NjMgMTQ1OC42ODUsODc0Ljk2M0MxNDU4LjM1OSw4NzUuNzc3IDE0NTguMTk2LDg3Ni40MjggMTQ1OC4xOTYsODc2LjkxNkMxNDU4LjE5Niw4NzYuOTk3IDE0NTguMzU5LDg3Ny44OTMgMTQ1OC42ODUsODc5LjYwMkMxNDU4LjM1OSw4ODAuMTMxIDE0NTguMTk2LDg4MC41MzcgMTQ1OC4xOTYsODgwLjgyMkMxNDU4LjUyMiw4ODEuMzUxIDE0NTguNjg1LDg4MS44MzkgMTQ1OC42ODUsODgyLjI4N0MxNDU4LjE5Niw4ODMuODMzIDE0NTcuOTUyLDg4NC44MSAxNDU3Ljk1Miw4ODUuMjE3TDE0NTguMTk2LDg4NS4yMTdMMTQ1Ny45NTIsODg1LjcwNUwxNDU3Ljk1Miw4ODYuMTkzQzE0NTcuOTkzLDg4Ny4xMjkgMTQ1OC4yMzcsODg4LjAyNCAxNDU4LjY4NSw4ODguODc5QzE0NTguMzU5LDg4OS41MyAxNDU4LjE5Niw4OTAuNDI1IDE0NTguMTk2LDg5MS41NjRMMTQ1OC4xOTYsODkzLjUxOEMxNDU4LjE5Niw4OTMuNjggMTQ1OC4yNzgsODkzLjc2MiAxNDU4LjQ0LDg5My43NjJMMTQ1OC4xOTYsODk0LjI1TDE0NTguMTk2LDg5NC40OTRDMTQ1OC4yMzcsODk1LjMwOCAxNDU4LjQsODk1LjcxNSAxNDU4LjY4NSw4OTUuNzE1TDE0NTguNDQsODk2LjIwM0wxNDU4LjQ0LDg5Ny45MTJDMTQ1OC40NCw4OTguMDc1IDE0NTguNTIyLDg5OC4xNTYgMTQ1OC42ODUsODk4LjE1NkwxNDU4LjE5Niw4OTkuMTMzTDE0NTguNDQsOTAwLjM1M0MxNDU4LjExNSw5MDIuNzk1IDE0NTcuOTUyLDkwNC41ODUgMTQ1Ny45NTIsOTA1LjcyNUwxNDU4LjE5Niw5MDUuNzI1TDE0NTcuOTUyLDkwNi4yMTNDMTQ1OC4wNzQsOTA2Ljg2NCAxNDU4LjIzNyw5MDcuMTg5IDE0NTguNDQsOTA3LjE4OUMxNDU4LjExNSw5MDcuNzE4IDE0NTcuOTUyLDkwOC4yMDcgMTQ1Ny45NTIsOTA4LjY1NEMxNDU4LjI3OCw5MDkuNDY4IDE0NTguNTIyLDkwOS44NzUgMTQ1OC42ODUsOTA5Ljg3NUMxNDU4LjM1OSw5MTAuNDA0IDE0NTguMTk2LDkxMC44OTIgMTQ1OC4xOTYsOTExLjM0TDE0NTguMTk2LDkxMi44MDVDMTQ1OC4xOTYsOTEyLjk2NyAxNDU4LjI3OCw5MTMuMDQ5IDE0NTguNDQsOTEzLjA0OUwxNDU4LjE5Niw5MTMuNTM3TDE0NTguMTk2LDkxNC43NThDMTQ1OC4xOTYsOTE0LjkyMSAxNDU4LjI3OCw5MTUuMDAyIDE0NTguNDQsOTE1LjAwMkwxNDU4LjE5Niw5MTUuNDlDMTQ1OC4yNzgsOTE3LjI4MSAxNDU4LjQ0LDkxOC4xNzYgMTQ1OC42ODUsOTE4LjE3NkwxNDU4LjQ0LDkxOC42NjRMMTQ1OC40NCw5MTkuODg1QzE0NTguNDQsOTIwLjA0OCAxNDU4LjUyMiw5MjAuMTI5IDE0NTguNjg1LDkyMC4xMjlDMTQ1OC4zNTksOTIwLjY1OCAxNDU4LjE5Niw5MjEuMDY1IDE0NTguMTk2LDkyMS4zNUMxNDU4LjUyMiw5MjEuODc5IDE0NTguNjg1LDkyMi4zNjcgMTQ1OC42ODUsOTIyLjgxNEMxNDU4LjY4NSw5MjMuMTQgMTQ1OC40NCw5MjMuNzEgMTQ1Ny45NTIsOTI0LjUyM0MxNDU4LjE1Niw5MjUuNjYzIDE0NTguNCw5MjYuMjMyIDE0NTguNjg1LDkyNi4yMzJMMTQ1Ny45NTIsOTI4LjQzQzE0NTguMDc0LDkyOS4wODEgMTQ1OC4yMzcsOTI5LjQwNiAxNDU4LjQ0LDkyOS40MDZDMTQ1OC40NCw5MzAuMTc5IDE0NTcuNDY0LDkzMC44MyAxNDU1LjUxMSw5MzEuMzU5TDE0NTIuMDkzLDkzMC42MjdDMTQ1MC43OTEsOTMwLjc5IDE0NTAuMTQsOTMxLjAzNCAxNDUwLjE0LDkzMS4zNTlDMTQ0OS42MTEsOTMxLjAzNCAxNDQ5LjEyMiw5MzAuODcxIDE0NDguNjc1LDkzMC44NzFDMTQ0OC41MTIsOTMwLjg3MSAxNDQ4LjQzMSw5MzAuOTUyIDE0NDguNDMxLDkzMS4xMTVMMTQ0Ny40NTQsOTMwLjYyN0MxNDQ2LjQ3OCw5MzAuNzQ5IDE0NDUuOTg5LDkzMC45MTIgMTQ0NS45ODksOTMxLjExNUwxNDQ1LjUwMSw5MzAuODcxTDE0NDUuMjU3LDkzMC44NzFDMTQ0NC40NDMsOTMwLjkxMiAxNDQ0LjAzNiw5MzEuMDc1IDE0NDQuMDM2LDkzMS4zNTlDMTQ0My41MDcsOTMxLjAzNCAxNDQzLjAxOSw5MzAuODcxIDE0NDIuNTcxLDkzMC44NzFDMTQ0Mi40MDksOTMwLjg3MSAxNDQyLjMyNyw5MzAuOTUyIDE0NDIuMzI3LDkzMS4xMTVDMTQ0MS41MTMsOTMwLjc5IDE0NDAuODYyLDkzMC42MjcgMTQ0MC4zNzQsOTMwLjYyN0wxNDM5LjM5OCw5MzEuMTE1TDE0MzcuMiw5MzAuODcxTDE0MzUuOTgsOTMxLjExNUwxNDM0LjUxNSw5MzAuODcxQzE0MzQuMDI2LDkzMS4wMzQgMTQzMy43ODIsOTMxLjE5NyAxNDMzLjc4Miw5MzEuMzU5TDE0MzMuMjk0LDkzMS4xMTVMMTQzMS4wOTcsOTMxLjExNUMxNDMwLjkzNCw5MzEuMTE1IDE0MzAuODUzLDkzMS4xOTcgMTQzMC44NTMsOTMxLjM1OUMxNDMwLjMyNCw5MzEuMDM0IDE0MjkuODM1LDkzMC44NzEgMTQyOS4zODgsOTMwLjg3MUwxNDI5LjE0NCw5MzAuODcxQzE0MjguOTgxLDkzMC44NzEgMTQyOC44OTksOTMwLjk1MiAxNDI4Ljg5OSw5MzEuMTE1TDE0MjguNDExLDkzMC44NzFDMTQyNy44ODIsOTMwLjg3MSAxNDI3LjQ3NSw5MzAuOTUyIDE0MjcuMTksOTMxLjExNUwxNDI1LjcyNiw5MzAuODcxTDE0MjQuMjYxLDkzMC44NzFDMTQyMy44OTUsOTMwLjg3MSAxNDIzLjU2OSw5MzAuOTUyIDE0MjMuMjg0LDkzMS4xMTVDMTQyMi45OTksOTMwLjk1MiAxNDIyLjY3NCw5MzAuODcxIDE0MjIuMzA4LDkzMC44NzFMMTQyMS4wODcsOTMwLjg3MUMxNDIwLjkyNCw5MzAuODcxIDE0MjAuODQzLDkzMC45NTIgMTQyMC44NDMsOTMxLjExNUMxNDIwLjUxNyw5MzAuOTUyIDE0MjAuMjczLDkzMC44NzEgMTQyMC4xMSw5MzAuODcxQzE0MTkuNTgxLDkzMC44NzEgMTQxOC4xOTgsOTMwLjc5IDE0MTUuOTYsOTMwLjYyN0wxNDE1Ljk2LDkzMC44NzFMMTQxNS40NzIsOTMwLjYyN0MxNDE0LjM3Myw5MzAuNzkgMTQxMy44MDMsOTMxLjAzNCAxNDEzLjc2Myw5MzEuMzU5QzE0MTMuMjM0LDkzMS4wMzQgMTQxMi43NDUsOTMwLjg3MSAxNDEyLjI5OCw5MzAuODcxTDE0MTAuMTAxLDkzMC44NzFDMTQwOS45MzgsOTMwLjg3MSAxNDA5Ljg1Niw5MzAuOTUyIDE0MDkuODU2LDkzMS4xMTVDMTQwOS41MzEsOTMwLjk1MiAxNDA4Ljc5OSw5MzAuNzkgMTQwNy42NTksOTMwLjYyN0MxNDA2LjIzNSw5MzAuNzkgMTQwNS4wMTQsOTMwLjg3MSAxNDAzLjk5Nyw5MzAuODcxTDE0MDMuMjY1LDkzMC44NzFDMTQwMy4xMDIsOTMwLjg3MSAxNDAzLjAyMSw5MzAuOTUyIDE0MDMuMDIxLDkzMS4xMTVDMTQwMi43MzYsOTMwLjk1MiAxNDAxLjc1OSw5MzAuNzkgMTQwMC4wOTEsOTMwLjYyN0MxMzk5LjExNCw5MzAuODcxIDEzOTguNjI2LDkzMS4xMTUgMTM5OC42MjYsOTMxLjM1OUwxMzk2LjkxNyw5MzEuMTE1TDEzOTQuNDc2LDkzMS4xMTVMMTM5My45ODcsOTMxLjM1OUMxMzkzLjk4Nyw5MzEuMjM3IDEzOTMuNzQzLDkzMC45OTMgMTM5My4yNTUsOTMwLjYyN0MxMzkyLjg0OCw5MzAuODcxIDEzOTEuOTUzLDkzMS4xMTUgMTM5MC41NjksOTMxLjM1OUwxMzg5LjM0OSw5MzAuNjI3TDEzODkuMTA1LDkzMC42MjdDMTM4OC40NTQsOTMwLjk1MiAxMzg4LjEyOCw5MzEuMTk3IDEzODguMTI4LDkzMS4zNTlDMTM4Ny41OTksOTMxLjAzNCAxMzg3LjExMSw5MzAuODcxIDEzODYuNjYzLDkzMC44NzFMMTM4Ni42NjMsOTMxLjExNUwxMzg2LjE3NSw5MzAuODcxTDEzODUuNDQyLDkzMC44NzFMMTM4NC45NTQsOTMxLjExNUMxMzg0LjQ2Niw5MzAuMzgzIDEzODQuMjIyLDkyOS44MTMgMTM4NC4yMjIsOTI5LjQwNkMxMzg0LjM4NCw5MjcuMzcyIDEzODQuNDY2LDkyNi4xNTEgMTM4NC40NjYsOTI1Ljc0NEMxMzg0LjQ2Niw5MjQuOTMgMTM4NC4zMDMsOTI0LjUyMyAxMzgzLjk3OCw5MjQuNTIzQzEzODQuMzAzLDkyMy44NzIgMTM4NC40NjYsOTIzLjMwMyAxMzg0LjQ2Niw5MjIuODE0TDEzODQuMjIyLDkyMi44MTRMMTM4NC40NjYsOTIyLjMyNkMxMzg0LjQ2Niw5MjEuNzU2IDEzODQuMzg0LDkyMS4wMjQgMTM4NC4yMjIsOTIwLjEyOUwxMzg0LjQ2Niw5MTguNDJDMTM4NC4zMDMsOTE2Ljg3NCAxMzg0LjIyMiw5MTUuMzI3IDEzODQuMjIyLDkxMy43ODFMMTM4NC4yMjIsOTEzLjUzN0MxMzg0LjIyMiw5MTMuMzc0IDEzODQuMTQsOTEzLjI5MyAxMzgzLjk3OCw5MTMuMjkzQzEzODQuMzAzLDkxMi43NjQgMTM4NC40NjYsOTEyLjM1NyAxMzg0LjQ2Niw5MTIuMDcyQzEzODQuMTQsOTExLjU0MyAxMzgzLjk3OCw5MTEuMTM2IDEzODMuOTc4LDkxMC44NTJMMTM4NC4yMjIsOTA3LjQzNEwxMzgzLjk3OCw5MDcuNDM0QzEzODQuMzAzLDkwNi45MDUgMTM4NC40NjYsOTA2LjQxNiAxMzg0LjQ2Niw5MDUuOTY5TDEzODQuNDY2LDkwMy43NzFDMTM4NC40NjYsOTAyLjk1OCAxMzg0LjMwMyw5MDIuNTUxIDEzODMuOTc4LDkwMi41NTFMMTM4NC4yMjIsOTAyLjA2MkMxMzg0LjIyMiw5MDEuNDkzIDEzODQuMTQsOTAwLjc2IDEzODMuOTc4LDg5OS44NjVDMTM4NC40NjYsODk5LjAxMSAxMzg0LjcxLDg5OC4xOTcgMTM4NC43MSw4OTcuNDI0QzEzODQuNzEsODk3LjI2MSAxMzg0LjYyOSw4OTcuMTggMTM4NC40NjYsODk3LjE4TDEzODQuNzEsODk2LjY5MUwxMzg0LjcxLDg5NS45NTlDMTM4NC4zODQsODk1LjMwOCAxMzg0LjE0LDg5NC45ODIgMTM4My45NzgsODk0Ljk4MkwxMzg0LjIyMiw4OTQuNDk0TDEzODQuMjIyLDg5My43NjJDMTM4NC4yMjIsODkzLjU5OSAxMzg0LjE0LDg5My41MTggMTM4My45NzgsODkzLjUxOEMxMzg0LjQ2Niw4OTIuNDYgMTM4NC43MSw4OTEuNzI3IDEzODQuNzEsODkxLjMyTDEzODQuNzEsODkxLjA3NkMxMzg0LjM4NCw4OTAuNDI1IDEzODQuMTQsODkwLjEgMTM4My45NzgsODkwLjFDMTM4NC4zMDMsODg5LjU3MSAxMzg0LjQ2Niw4ODkuMDgyIDEzODQuNDY2LDg4OC42MzVMMTM4NC40NjYsODg3LjY1OEMxMzg0LjQ2Niw4ODcuMDg5IDEzODQuMzg0LDg4Ni4zNTYgMTM4NC4yMjIsODg1LjQ2MUMxMzg0LjM4NCw4ODUuMjE3IDEzODQuNDY2LDg4NC43MjggMTM4NC40NjYsODgzLjk5NkwxMzg0LjIyMiw4ODMuOTk2TDEzODQuNDY2LDg4My41MDhMMTM4NC40NjYsODgzLjI2NEMxMzg0LjQ2Niw4ODIuMTI0IDEzODQuMzAzLDg4MS41NTUgMTM4My45NzgsODgxLjU1NUMxMzg0LjMwMyw4ODAuNzQxIDEzODQuNTQ3LDg4MC4zMzQgMTM4NC43MSw4ODAuMzM0TDEzODQuNDY2LDg3OS44NDZMMTM4NC40NjYsODc4LjEzN0MxMzg0LjQ2Niw4NzcuOTc0IDEzODQuMzAzLDg3Ny4zMjMgMTM4My45NzgsODc2LjE4NEMxMzg0LjEsODc1LjIwNyAxMzg0LjM0NCw4NzQuNzE5IDEzODQuNzEsODc0LjcxOUMxMzg0LjM4NCw4NzMuOTA1IDEzODQuMTQsODczLjQ5OCAxMzgzLjk3OCw4NzMuNDk4QzEzODQuMzAzLDg3Mi42NDQgMTM4NC40NjYsODcxLjk5MiAxMzg0LjQ2Niw4NzEuNTQ1QzEzODQuMzAzLDg3MS4wNTcgMTM4NC4xNCw4NzAuODEyIDEzODMuOTc4LDg3MC44MTJDMTM4NC4zMDMsODcwLjI4NCAxMzg0LjQ2Niw4NjkuODc3IDEzODQuNDY2LDg2OS41OTJMMTM4NC4yMjIsODY4LjYxNUwxMzg0LjQ2Niw4NjguMTI3TDEzODMuOTc4LDg2Ni45MDZDMTM4NC4xLDg2Ni4yNTUgMTM4NC4yNjIsODY1LjkzIDEzODQuNDY2LDg2NS45M0wxMzg0LjIyMiw4NjQuOTUzTDEzODQuNDY2LDg2Mi41MTJDMTM4NC4zMDMsODYyLjAyMyAxMzg0LjE0LDg2MS43NzkgMTM4My45NzgsODYxLjc3OUwxMzg0LjIyMiw4NTguODVMMTM4NC4yMjIsODU1LjY3NkMxMzg0LjIyMiw4NTUuMTA2IDEzODQuMzAzLDg1NC4zNzQgMTM4NC40NjYsODUzLjQ3OEMxMzg0LjM0NCw4NTIuODI3IDEzODQuMTgxLDg1Mi41MDIgMTM4My45NzgsODUyLjUwMkwxMzg0LjQ2Niw4NTEuNTI1QzEzODQuMTQsODUwLjk5NiAxMzgzLjk3OCw4NTAuNTA4IDEzODMuOTc4LDg1MC4wNjFMMTM4My45NzgsODQ5LjgxNkwxMzg0LjQ2Niw4NDguMTA3TDEzODMuOTc4LDg0Ny4xMzFDMTM4NC4yMjIsODQ3LjEzMSAxMzg0LjcxLDg0Ni4zOTggMTM4NS40NDIsODQ0LjkzNEwxMzg1LjkzMSw4NDQuOTM0TDEzODcuMTUxLDg0NS4xNzhDMTM4Ny44MDIsODQ1LjA1NiAxMzg4LjEyOCw4NDQuODkzIDEzODguMTI4LDg0NC42ODlaTTE0MTMuMjc0LDg1Mi4wMTRMMTQxMS44MSw4NTEuNzdDMTQxMS4yODEsODUyLjQyMSAxNDA5LjI0Niw4NTMuMjM0IDE0MDUuNzA2LDg1NC4yMTFDMTQwNS43MDYsODU0LjQxNCAxNDA1LjEzNiw4NTQuODIxIDE0MDMuOTk3LDg1NS40MzJMMTQwMi41MzIsODU1LjE4N0MxNDAxLjc1OSw4NTcuMDE5IDEzOTkuODA2LDg1OC44OSAxMzk2LjY3Myw4NjAuODAzQzEzOTYuNjczLDg2MS45NDIgMTM5Ni4zNDcsODYyLjUxMiAxMzk1LjY5Niw4NjIuNTEyQzEzOTUuMDg2LDg2Mi41MTIgMTM5NC42NzksODYzLjg5NSAxMzk0LjQ3Niw4NjYuNjYyQzEzOTMuOTA2LDg2Ni42NjIgMTM5My40MTgsODY3LjYzOSAxMzkzLjAxMSw4NjkuNTkyTDEzOTIuNzY3LDg2OS41OTJMMTM5My4wMTEsODcyLjUyMUwxMzkzLjAxMSw4NzMuNDk4QzEzOTMuMDExLDg3NC4zNTMgMTM5Mi44NDgsODc2LjA2MiAxMzkyLjUyMyw4NzguNjI1QzEzOTIuODQ4LDg3OC42NjYgMTM5My4wMTEsODc4LjgyOCAxMzkzLjAxMSw4NzkuMTEzTDEzOTMuMDExLDg4MS4zMTFDMTM5My4wMTEsODgyLjE2NSAxMzkyLjkyOSw4ODMuNTQ4IDEzOTIuNzY3LDg4NS40NjFMMTM5My4yNTUsODg1LjcwNUwxMzkzLjAxMSw4ODcuNDE0TDEzOTMuMDExLDg4Ny45MDJDMTM5My4wMTEsODg4LjA2NSAxMzkzLjA5Miw4ODguMTQ2IDEzOTMuMjU1LDg4OC4xNDZMMTM5My4wMTEsODg4LjYzNUwxMzkzLjAxMSw4OTAuMUwxMzkzLjI1NSw4OTEuMzJDMTM5Mi45MjksODkxLjM2MSAxMzkyLjc2Nyw4OTEuNTI0IDEzOTIuNzY3LDg5MS44MDlDMTM5Mi43NjcsODkyLjM3OCAxMzkyLjg0OCw4OTMuMTExIDEzOTMuMDExLDg5NC4wMDZDMTM5Mi44NDgsODk1LjA2NCAxMzkyLjc2Nyw4OTYuMTIyIDEzOTIuNzY3LDg5Ny4xOEMxMzkzLjA5Miw4OTguMjM4IDEzOTMuMjU1LDg5OC45NyAxMzkzLjI1NSw4OTkuMzc3TDEzOTMuMjU1LDkwMC4xMDlDMTM5My4yNTUsOTAxLjE2NyAxMzkzLjE3NCw5MDIuMjI1IDEzOTMuMDExLDkwMy4yODNMMTM5My4yNTUsOTA0LjUwNEMxMzkzLjA5Miw5MDUuMzU4IDEzOTMuMDExLDkwNi4xNzIgMTM5My4wMTEsOTA2Ljk0NUwxMzkzLjI1NSw5MDYuOTQ1TDEzOTMuMDExLDkwNy40MzRMMTM5My4wMTEsOTA4LjQxQzEzOTMuMjk2LDkwOC42OTUgMTM5My43MDMsOTA5LjU5IDEzOTQuMjMxLDkxMS4wOTZDMTM5NS4yMDgsOTEyLjAzMiAxMzk1LjY5Niw5MTMuMTcxIDEzOTUuNjk2LDkxNC41MTRDMTM5Ni43MTQsOTE1LjMyNyAxMzk3LjQ0Niw5MTUuNzM0IDEzOTcuODk0LDkxNS43MzRDMTM5Ny44OTQsOTE2LjQ2NyAxMzk4Ljc4OSw5MTcuNDQzIDE0MDAuNTc5LDkxOC42NjRMMTQwMS4zMTIsOTE4LjY2NEwxNDAxLjMxMiw5MTkuODg1TDE0MDQuMjQxLDkyMS4zNUMxNDA0LjI0MSw5MjIuMDAxIDE0MDQuODkyLDkyMi4zMjYgMTQwNi4xOTQsOTIyLjMyNkwxNDEyLjc4Niw5MjQuMjc5QzE0MTMuMDMsOTI0LjI3OSAxNDEzLjg0NCw5MjQuNjg2IDE0MTUuMjI4LDkyNS41TDE0MTYuMjA0LDkyNS41TDE0MTYuOTM3LDkyNS4wMTJMMTQxNy40MjUsOTI1LjAxMkMxNDE3Ljk1NCw5MjUuNSAxNDE4LjM2MSw5MjUuNzQ0IDE0MTguNjQ2LDkyNS43NDRMMTQyMC4zNTUsOTI1LjI1NkMxNDIwLjM1NSw5MjQuNjg2IDE0MjAuMjczLDkyMy45NTQgMTQyMC4xMSw5MjMuMDU5TDE0MjAuMzU1LDkyMS4zNUMxNDIwLjE5Miw5MTkuODAzIDE0MjAuMTEsOTE4LjI1NyAxNDIwLjExLDkxNi43MTFMMTQyMC4xMSw5MTYuNDY3QzE0MjAuMTEsOTE2LjMwNCAxNDIwLjAyOSw5MTYuMjIzIDE0MTkuODY2LDkxNi4yMjNDMTQyMC4xOTIsOTE1LjY5NCAxNDIwLjM1NSw5MTUuMjg3IDE0MjAuMzU1LDkxNS4wMDJDMTQyMC4wMjksOTE0LjQ3MyAxNDE5Ljg2Niw5MTMuOTg1IDE0MTkuODY2LDkxMy41MzdMMTQxOS44NjYsOTEyLjMxNkMxNDE4LjQwMSw5MTIuMTEzIDE0MTcuMDk5LDkxMS42MjUgMTQxNS45Niw5MTAuODUyQzE0MTUuMDY1LDkxMS4wMTQgMTQxNC4zMzIsOTExLjA5NiAxNDEzLjc2Myw5MTEuMDk2TDE0MTMuNTE5LDkxMS4wOTZDMTQxMi4wNTQsOTA4Ljk4IDE0MTEuMTU5LDkwNy45MjIgMTQxMC44MzMsOTA3LjkyMkMxNDEwLjAxOSw5MDcuMDY3IDE0MDkuMjA1LDkwNS40NCAxNDA4LjM5Miw5MDMuMDM5QzE0MDguODgsOTAyLjIyNSAxNDA5LjEyNCw5MDEuNTc0IDE0MDkuMTI0LDkwMS4wODZMMTQwOC44OCw4OTkuNjIxTDE0MDkuMzY4LDg5OC42NDVDMTQwOS4yMDUsODk3LjAxNyAxNDA4Ljk2MSw4OTYuMDQgMTQwOC42MzYsODk1LjcxNUwxNDA4LjYzNiw4OTUuMjI3TDE0MDkuMTI0LDg5NC40OTRMMTQwOS4xMjQsODkzLjI3M0MxNDA5LjEyNCw4OTMuMTExIDE0MDkuMDQzLDg5My4wMjkgMTQwOC44OCw4OTMuMDI5TDE0MDkuMTI0LDg5Mi41NDFMMTQwOS4xMjQsODkxLjMyQzE0MDkuMTI0LDg5MS4xNTggMTQwOS4wNDMsODkxLjA3NiAxNDA4Ljg4LDg5MS4wNzZDMTQwOS4yMDUsODkwLjU0NyAxNDA5LjM2OCw4OTAuMDU5IDE0MDkuMzY4LDg4OS42MTFMMTQwOS4zNjgsODg5LjM2N0MxNDA5LjA0Myw4ODguODc5IDE0MDguNzk5LDg4OC4zMDkgMTQwOC42MzYsODg3LjY1OEMxNDA4Ljc5OSw4ODUuNTQyIDE0MDguODgsODgzLjgzMyAxNDA4Ljg4LDg4Mi41MzFMMTQwOC44OCw4ODEuMzExQzE0MDguODgsODgxLjE0OCAxNDA5LjA0Myw4ODAuNDk3IDE0MDkuMzY4LDg3OS4zNTdMMTQwOS4zNjgsODc5LjExM0MxNDA5LjM2OCw4NzguNzg4IDE0MDkuMTI0LDg3OC42MjUgMTQwOC42MzYsODc4LjYyNUwxNDA5LjM2OCw4NzYuMTg0QzE0MDkuMzY4LDg3NS44MTcgMTQwOS4yODcsODc1LjQ5MiAxNDA5LjEyNCw4NzUuMjA3QzE0MDkuMjg3LDg3NC45MjIgMTQwOS4zNjgsODc0LjU5NyAxNDA5LjM2OCw4NzQuMjNMMTQwOS4zNjgsODczLjk4NkMxNDA4Ljg4LDg3My40NTcgMTQwOC42MzYsODczLjA1IDE0MDguNjM2LDg3Mi43NjZDMTQwOC45NjEsODcyLjIzNyAxNDA5LjEyNCw4NzEuNzQ4IDE0MDkuMTI0LDg3MS4zMDFMMTQwOS4xMjQsODcxLjA1N0MxNDA5LjEyNCw4NzAuODk0IDE0MDkuMDQzLDg3MC44MTIgMTQwOC44OCw4NzAuODEyQzE0MDguODgsODY5LjQyOSAxNDEwLjA0LDg2OC4yMDggMTQxMi4zNTksODY3LjE1QzE0MTIuMzU5LDg2NS44NDggMTQxMi45OSw4NjUuMTk3IDE0MTQuMjUxLDg2NS4xOTdMMTQxNS45Niw4NjUuNDQxQzE0MTUuOTYsODY0Ljg3MiAxNDE2Ljg1NSw4NjQuMzgzIDE0MTguNjQ2LDg2My45NzdMMTQxOS44NjYsODY0LjIyMUwxNDIwLjExLDg2Mi41MTJMMTQyMC4xMSw4NTguNjA1QzE0MjAuMTEsODU4LjAzNiAxNDIwLjE5Miw4NTcuMzAzIDE0MjAuMzU1LDg1Ni40MDhDMTQyMC4yMzIsODU1Ljc1NyAxNDIwLjA3LDg1NS40MzIgMTQxOS44NjYsODU1LjQzMkwxNDIwLjM1NSw4NTQuNDU1QzE0MjAuMDI5LDg1My45MjYgMTQxOS44NjYsODUzLjQzOCAxNDE5Ljg2Niw4NTIuOTlMMTQxOS44NjYsODUyLjc0NkMxNDE5Ljg2Niw4NTIuMjk4IDE0MjAuMDI5LDg1MS44MSAxNDIwLjM1NSw4NTEuMjgxTDE0MTYuNjkyLDg1MC41NDlMMTQxNi4yMDQsODUwLjU0OUMxNDE1LjcxNiw4NTAuOTE1IDE0MTQuNzM5LDg1MS40MDMgMTQxMy4yNzQsODUyLjAxNFpNMTQyNi40NTgsODUyLjAxNEMxNDI2LjQ5OSw4NTMuMTUzIDE0MjYuNjYyLDg1My43MjMgMTQyNi45NDYsODUzLjcyM0MxNDI2LjYyMSw4NTQuMjExIDE0MjYuNDU4LDg1NC43ODEgMTQyNi40NTgsODU1LjQzMkMxNDI2LjQ5OSw4NTYuNzM0IDE0MjYuNjYyLDg1Ny4zODUgMTQyNi45NDYsODU3LjM4NUwxNDI2LjcwMiw4NTcuODczTDE0MjYuNzAyLDg1OC42MDVDMTQyNi43MDIsODU4Ljc2OCAxNDI2Ljc4NCw4NTguODUgMTQyNi45NDYsODU4Ljg1TDE0MjYuNDU4LDg2MC41NTlDMTQyNi45NDYsODYxLjM3MiAxNDI3LjE5LDg2Mi4xODYgMTQyNy4xOSw4NjNMMTQyNy4xOSw4NjQuMjIxTDE0MjguODk5LDg2NC40NjVMMTQzMC42MDgsODY0LjIyMUMxNDMwLjYwOCw4NjQuNDY1IDE0MzAuODUzLDg2NC43MDkgMTQzMS4zNDEsODY0Ljk1M0wxNDMyLjU2Miw4NjQuOTUzQzE0MzIuNTYyLDg2NS43MjYgMTQzMy45NDUsODY2LjYyMSAxNDM2LjcxMiw4NjcuNjM5TDE0MzguNjY1LDg2OC44NTlMMTQ0MS4xMDYsODY4Ljg1OUMxNDQ1LjE3Niw4NjcuNjc5IDE0NDcuMjEsODY2LjIxNCAxNDQ3LjIxLDg2NC40NjVDMTQ0Ny43MzksODY0LjQ2NSAxNDQ4LjA2NSw4NjMuMjQ0IDE0NDguMTg3LDg2MC44MDNDMTQ0Ny44NjEsODYwLjgwMyAxNDQ3LjY5OCw4NjAuNjQgMTQ0Ny42OTgsODYwLjMxNEwxNDQ3Ljk0Miw4NTguODVDMTQ0Ny4zNzMsODU4LjAzNiAxNDQ1LjAxMyw4NTYuNTcxIDE0NDAuODYyLDg1NC40NTVDMTQ0MC44NjIsODU0LjAwNyAxNDM4LjkwOSw4NTMuMjc1IDE0MzUuMDAzLDg1Mi4yNThDMTQzMy42Niw4NTEuMjgxIDE0MzEuMjE5LDg1MC43OTMgMTQyNy42NzksODUwLjc5M0MxNDI3LjIzMSw4NTAuOTE1IDE0MjYuODI0LDg1MS4zMjIgMTQyNi40NTgsODUyLjAxNFpNMTQyNi43MDIsOTEzLjc4MUwxNDI2LjcwMiw5MTQuMjdDMTQyNi43MDIsOTE0LjQzMiAxNDI2Ljc4NCw5MTQuNTE0IDE0MjYuOTQ2LDkxNC41MTRMMTQyNi43MDIsOTE1LjAwMkMxNDI2Ljc4NCw5MTYuNzkyIDE0MjYuOTQ2LDkxNy42ODcgMTQyNy4xOSw5MTcuNjg3TDE0MjYuOTQ2LDkxOC4xNzZMMTQyNi45NDYsOTE5LjM5NkMxNDI2Ljk0Niw5MTkuNTU5IDE0MjcuMDI4LDkxOS42NDEgMTQyNy4xOSw5MTkuNjQxQzE0MjYuODY1LDkyMC4xNyAxNDI2LjcwMiw5MjAuNTc2IDE0MjYuNzAyLDkyMC44NjFDMTQyNy4wMjgsOTIxLjM5IDE0MjcuMTksOTIxLjg3OSAxNDI3LjE5LDkyMi4zMjZDMTQyNi43MDIsOTIzLjUwNiAxNDI2LjQ1OCw5MjQuMTU3IDE0MjYuNDU4LDkyNC4yNzlDMTQyNi43ODQsOTI1LjI1NiAxNDI3LjQzNSw5MjUuNzQ0IDE0MjguNDExLDkyNS43NDRMMTQyOC42NTUsOTI1Ljc0NEMxNDI4Ljg5OSw5MjUuMzM3IDE0MzAuODUzLDkyNC45MyAxNDM0LjUxNSw5MjQuNTIzQzE0MzUuODU3LDkyNC41MjMgMTQzNy40MDQsOTIzLjk1NCAxNDM5LjE1Myw5MjIuODE0QzE0NDAuNjE4LDkyMi44MTQgMTQ0MS4zNTEsOTIyLjU3IDE0NDEuMzUxLDkyMi4wODJDMTQ0MS4zNTEsOTIxLjMwOSAxNDQyLjY1Myw5MjAuNjU4IDE0NDUuMjU3LDkyMC4xMjlMMTQ0OC40MzEsOTE1LjI0NkwxNDQ4LjQzMSw5MTUuMDAyTDE0NDcuMjEsOTExLjM0QzE0NDYuNjQsOTExLjAxNCAxNDQ1Ljk4OSw5MTAuMjgyIDE0NDUuMjU3LDkwOS4xNDNMMTQ0Mi4wODMsOTA3LjY3OEMxNDQwLjk0NCw5MDcuODQgMTQ0MC4yOTMsOTA3LjkyMiAxNDQwLjEzLDkwNy45MjJDMTQzOC43MDYsOTA3Ljc1OSAxNDM3LjgxMSw5MDcuNjc4IDE0MzcuNDQ0LDkwNy42NzhDMTQzNi45OTcsOTA3LjY3OCAxNDM2LjE4Myw5MDguNDEgMTQzNS4wMDMsOTA5Ljg3NUMxNDMyLjIzNiw5MTEuMzQgMTQyOS44NzYsOTEyLjA3MiAxNDI3LjkyMyw5MTIuMDcyQzE0MjcuMTA5LDkxMi4wNzIgMTQyNi43MDIsOTEyLjY0MiAxNDI2LjcwMiw5MTMuNzgxWiIgc3R5bGU9ImZpbGw6cmdiKDEyOCwxMjgsMTI4KTtmaWxsLXJ1bGU6bm9uemVybzsiLz4KICAgICAgICAgICAgPHBhdGggZD0iTTE0NTkuNiw4NDQuNjg5QzE0NjAuMzczLDg0NS4wMTUgMTQ2MS4zNSw4NDUuMTc4IDE0NjIuNTMsODQ1LjE3OEMxNDYyLjczMyw4NDUuMTc4IDE0NjMuNTQ3LDg0NS4wOTYgMTQ2NC45NzEsODQ0LjkzNEMxNDY1LjYyMiw4NDUuMDU2IDE0NjUuOTQ4LDg0NS4yMTggMTQ2NS45NDgsODQ1LjQyMkMxNDY3LjA4Nyw4NDUuMjU5IDE0NjcuODIsODQ1LjA5NiAxNDY4LjE0NSw4NDQuOTM0TDE0NjkuODU0LDg0NS4xNzhDMTQ3MC4yNjEsODQ1LjE3OCAxNDcwLjkxMiw4NDUuMDk2IDE0NzEuODA3LDg0NC45MzRDMTQ3Mi42NjIsODQ1LjA5NiAxNDczLjQ3NSw4NDUuMTc4IDE0NzQuMjQ5LDg0NS4xNzhDMTQ3NS41NTEsODQ1LjE3OCAxNDc2LjIwMiw4NDUuMDE1IDE0NzYuMjAyLDg0NC42ODlDMTQ3Ni44MTIsODQ1LjAxNSAxNDc3LjU0NCw4NDUuMTc4IDE0NzguMzk5LDg0NS4xNzhMMTQ3OC44ODcsODQ0LjkzNEwxNDc5LjM3Niw4NDUuMTc4QzE0ODAuMDI3LDg0NS4wNTYgMTQ4MC4zNTIsODQ0Ljg5MyAxNDgwLjM1Miw4NDQuNjg5TDE0ODEuNTczLDg0NC45MzRMMTQ4Mi41NDksODQ0LjkzNEMxNDgzLjM2Myw4NDQuOTM0IDE0ODQuNTg0LDg0NS4wMTUgMTQ4Ni4yMTEsODQ1LjE3OEwxNDg2LjIxMSw4NDQuOTM0TDE0ODYuNyw4NDUuMTc4QzE0ODcuNTE0LDg0NS4xNzggMTQ4Ny45Miw4NDUuMDE1IDE0ODcuOTIsODQ0LjY4OUMxNDg4Ljg5Nyw4NDUuMDE1IDE0OTAuMTE4LDg0NS4xNzggMTQ5MS41ODMsODQ1LjE3OEMxNDkyLjA3MSw4NDUuMDE1IDE0OTIuMzE1LDg0NC44NTIgMTQ5Mi4zMTUsODQ0LjY4OUMxNDkyLjg0NCw4NDUuMDE1IDE0OTMuMzMyLDg0NS4xNzggMTQ5My43OCw4NDUuMTc4TDE0OTQuMDI0LDg0NS4xNzhMMTQ5NS40ODksODQ0LjkzNEMxNDk1Ljc3NCw4NDUuMDk2IDE0OTYuMTgxLDg0NS4xNzggMTQ5Ni43MSw4NDUuMTc4TDE0OTcuNjg2LDg0NC42ODlDMTQ5OS4wNyw4NDQuODUyIDE1MDAuMjA5LDg0NC45MzQgMTUwMS4xMDQsODQ0LjkzNEMxNTAxLjI2Nyw4NDQuOTM0IDE1MDEuMzQ4LDg0NC44NTIgMTUwMS4zNDgsODQ0LjY4OUMxNTAxLjk5OSw4NDUuMDE1IDE1MDIuODk0LDg0NS4xNzggMTUwNC4wMzQsODQ1LjE3OEwxNTA1LjAxLDg0NS4xNzhDMTUwNS4xNzMsODQ1LjE3OCAxNTA1LjI1NCw4NDUuMDk2IDE1MDUuMjU0LDg0NC45MzRMMTUwNS43NDMsODQ1LjE3OEwxNTA3Ljk0LDg0NS4xNzhDMTUwOC43NTQsODQ1LjE3OCAxNTA5LjE2MSw4NDUuMDE1IDE1MDkuMTYxLDg0NC42ODlMMTUxMC4xMzcsODQ1LjE3OEMxNTExLjQzOSw4NDUuMDU2IDE1MTIuMDksODQ0Ljg5MyAxNTEyLjA5LDg0NC42ODlDMTUxMi44MjMsODQ1LjAxNSAxNTEzLjYzNyw4NDUuMTc4IDE1MTQuNTMyLDg0NS4xNzhMMTUxNC41MzIsODQ0LjkzNEwxNTE1LjAyLDg0NS4xNzhMMTUxNS43NTIsODQ1LjE3OEMxNTE1LjkxNSw4NDUuMTc4IDE1MTUuOTk3LDg0NS4wOTYgMTUxNS45OTcsODQ0LjkzNEwxNTE2LjQ4NSw4NDUuMTc4TDE1MTcuNzA2LDg0NS4xNzhDMTUxOC41MTksODQ1LjE3OCAxNTE4LjkyNiw4NDUuMDE1IDE1MTguOTI2LDg0NC42ODlDMTUxOS40NTUsODQ1LjAxNSAxNTE5Ljk0NCw4NDUuMTc4IDE1MjAuMzkxLDg0NS4xNzhMMTUyMS4xMjQsODQ1LjE3OEMxNTIxLjkzNyw4NDUuMTc4IDE1MjIuMzQ0LDg0NS4wMTUgMTUyMi4zNDQsODQ0LjY4OUMxNTI0LjQ2LDg0NS4wNTYgMTUyNS41MTgsODQ1LjMgMTUyNS41MTgsODQ1LjQyMkMxNTI2LjMzMiw4NDUuMDk2IDE1MjYuNzM5LDg0NC44NTIgMTUyNi43MzksODQ0LjY4OUwxNTI3LjIyNyw4NDQuOTM0TDE1MjcuOTYsODQ0LjkzNEMxNTI4LjEyMiw4NDQuOTM0IDE1MjguMjA0LDg0NC44NTIgMTUyOC4yMDQsODQ0LjY4OUMxNTI4LjYxMSw4NDQuNjg5IDE1MjkuMjYyLDg0NS4zNCAxNTMwLjE1Nyw4NDYuNjQzQzE1MjkuODMxLDg0Ny4xNzIgMTUyOS42NjksODQ3LjU3OCAxNTI5LjY2OSw4NDcuODYzQzE1MjkuODMxLDg0OC4zNTIgMTUyOS45OTQsODQ4LjU5NiAxNTMwLjE1Nyw4NDguNTk2QzE1MjkuNjY5LDg0OS40MDkgMTUyOS40MjQsODUwLjA2MSAxNTI5LjQyNCw4NTAuNTQ5QzE1MjkuNDY1LDg1MS4yIDE1MjkuNjI4LDg1MS41MjUgMTUyOS45MTMsODUxLjUyNUMxNTI5LjU4Nyw4NTIuMDU0IDE1MjkuNDI0LDg1Mi41NDMgMTUyOS40MjQsODUyLjk5QzE1MjkuNDI0LDg1My44MDQgMTUyOS41ODcsODU0LjIxMSAxNTI5LjkxMyw4NTQuMjExQzE1MjkuNTg3LDg1NC42OTkgMTUyOS40MjQsODU1LjI2OSAxNTI5LjQyNCw4NTUuOTJDMTUyOS40NjUsODU3LjIyMiAxNTI5LjYyOCw4NTcuODczIDE1MjkuOTEzLDg1Ny44NzNMMTUyOS42NjksODU4LjM2MUwxNTI5LjY2OSw4NTkuMDk0QzE1MjkuNjY5LDg1OS4yNTYgMTUyOS43NSw4NTkuMzM4IDE1MjkuOTEzLDg1OS4zMzhMMTUyOS40MjQsODYxLjA0N0MxNTI5LjkxMyw4NjEuODYxIDE1MzAuMTU3LDg2Mi42NzQgMTUzMC4xNTcsODYzLjQ4OEMxNTMwLjE1Nyw4NjMuOTc3IDE1MjkuOTEzLDg2NS4xMTYgMTUyOS40MjQsODY2LjkwNkwxNTI5LjQyNCw4NjcuMTVDMTUyOS40MjQsODY3LjMxMyAxNTI5LjUwNiw4NjcuMzk1IDE1MjkuNjY5LDg2Ny4zOTVDMTUyOS41MDYsODY3LjcyIDE1MjkuNDI0LDg2Ny45NjQgMTUyOS40MjQsODY4LjEyN0MxNTI5Ljc5MSw4NjkuOTE3IDE1MzAuMDM1LDg3MC44MTIgMTUzMC4xNTcsODcwLjgxMkwxNTI5LjQyNCw4NzIuMDMzQzE1MjkuNjY5LDg3My45ODYgMTUyOS45MTMsODc0Ljk2MyAxNTMwLjE1Nyw4NzQuOTYzQzE1MjkuODMxLDg3NS43NzcgMTUyOS42NjksODc2LjQyOCAxNTI5LjY2OSw4NzYuOTE2QzE1MjkuNjY5LDg3Ni45OTcgMTUyOS44MzEsODc3Ljg5MyAxNTMwLjE1Nyw4NzkuNjAyQzE1MjkuODMxLDg4MC4xMzEgMTUyOS42NjksODgwLjUzNyAxNTI5LjY2OSw4ODAuODIyQzE1MjkuOTk0LDg4MS4zNTEgMTUzMC4xNTcsODgxLjgzOSAxNTMwLjE1Nyw4ODIuMjg3QzE1MjkuNjY5LDg4My44MzMgMTUyOS40MjQsODg0LjgxIDE1MjkuNDI0LDg4NS4yMTdMMTUyOS42NjksODg1LjIxN0wxNTI5LjQyNCw4ODUuNzA1TDE1MjkuNDI0LDg4Ni4xOTNDMTUyOS40NjUsODg3LjEyOSAxNTI5LjcwOSw4ODguMDI0IDE1MzAuMTU3LDg4OC44NzlDMTUyOS44MzEsODg5LjUzIDE1MjkuNjY5LDg5MC40MjUgMTUyOS42NjksODkxLjU2NEwxNTI5LjY2OSw4OTMuNTE4QzE1MjkuNjY5LDg5My42OCAxNTI5Ljc1LDg5My43NjIgMTUyOS45MTMsODkzLjc2MkwxNTI5LjY2OSw4OTQuMjVMMTUyOS42NjksODk0LjQ5NEMxNTI5LjcwOSw4OTUuMzA4IDE1MjkuODcyLDg5NS43MTUgMTUzMC4xNTcsODk1LjcxNUwxNTI5LjkxMyw4OTYuMjAzTDE1MjkuOTEzLDg5Ny45MTJDMTUyOS45MTMsODk4LjA3NSAxNTI5Ljk5NCw4OTguMTU2IDE1MzAuMTU3LDg5OC4xNTZMMTUyOS42NjksODk5LjEzM0wxNTI5LjkxMyw5MDAuMzUzQzE1MjkuNTg3LDkwMi43OTUgMTUyOS40MjQsOTA0LjU4NSAxNTI5LjQyNCw5MDUuNzI1TDE1MjkuNjY5LDkwNS43MjVMMTUyOS40MjQsOTA2LjIxM0MxNTI5LjU0Niw5MDYuODY0IDE1MjkuNzA5LDkwNy4xODkgMTUyOS45MTMsOTA3LjE4OUMxNTI5LjU4Nyw5MDcuNzE4IDE1MjkuNDI0LDkwOC4yMDcgMTUyOS40MjQsOTA4LjY1NEMxNTI5Ljc1LDkwOS40NjggMTUyOS45OTQsOTA5Ljg3NSAxNTMwLjE1Nyw5MDkuODc1QzE1MjkuODMxLDkxMC40MDQgMTUyOS42NjksOTEwLjg5MiAxNTI5LjY2OSw5MTEuMzRMMTUyOS42NjksOTEyLjgwNUMxNTI5LjY2OSw5MTIuOTY3IDE1MjkuNzUsOTEzLjA0OSAxNTI5LjkxMyw5MTMuMDQ5TDE1MjkuNjY5LDkxMy41MzdMMTUyOS42NjksOTE0Ljc1OEMxNTI5LjY2OSw5MTQuOTIxIDE1MjkuNzUsOTE1LjAwMiAxNTI5LjkxMyw5MTUuMDAyTDE1MjkuNjY5LDkxNS40OUMxNTI5Ljc1LDkxNy4yODEgMTUyOS45MTMsOTE4LjE3NiAxNTMwLjE1Nyw5MTguMTc2TDE1MjkuOTEzLDkxOC42NjRMMTUyOS45MTMsOTE5Ljg4NUMxNTI5LjkxMyw5MjAuMDQ4IDE1MjkuOTk0LDkyMC4xMjkgMTUzMC4xNTcsOTIwLjEyOUMxNTI5LjgzMSw5MjAuNjU4IDE1MjkuNjY5LDkyMS4wNjUgMTUyOS42NjksOTIxLjM1QzE1MjkuOTk0LDkyMS44NzkgMTUzMC4xNTcsOTIyLjM2NyAxNTMwLjE1Nyw5MjIuODE0QzE1MzAuMTU3LDkyMy4xNCAxNTI5LjkxMyw5MjMuNzEgMTUyOS40MjQsOTI0LjUyM0MxNTI5LjYyOCw5MjUuNjYzIDE1MjkuODcyLDkyNi4yMzIgMTUzMC4xNTcsOTI2LjIzMkwxNTI5LjQyNCw5MjguNDNDMTUyOS41NDYsOTI5LjA4MSAxNTI5LjcwOSw5MjkuNDA2IDE1MjkuOTEzLDkyOS40MDZDMTUyOS45MTMsOTMwLjE3OSAxNTI4LjkzNiw5MzAuODMgMTUyNi45ODMsOTMxLjM1OUwxNTIzLjU2NSw5MzAuNjI3QzE1MjIuMjYzLDkzMC43OSAxNTIxLjYxMiw5MzEuMDM0IDE1MjEuNjEyLDkzMS4zNTlDMTUyMS4wODMsOTMxLjAzNCAxNTIwLjU5NSw5MzAuODcxIDE1MjAuMTQ3LDkzMC44NzFDMTUxOS45ODQsOTMwLjg3MSAxNTE5LjkwMyw5MzAuOTUyIDE1MTkuOTAzLDkzMS4xMTVMMTUxOC45MjYsOTMwLjYyN0MxNTE3Ljk1LDkzMC43NDkgMTUxNy40NjEsOTMwLjkxMiAxNTE3LjQ2MSw5MzEuMTE1TDE1MTYuOTczLDkzMC44NzFMMTUxNi43MjksOTMwLjg3MUMxNTE1LjkxNSw5MzAuOTEyIDE1MTUuNTA4LDkzMS4wNzUgMTUxNS41MDgsOTMxLjM1OUMxNTE0Ljk3OSw5MzEuMDM0IDE1MTQuNDkxLDkzMC44NzEgMTUxNC4wNDQsOTMwLjg3MUMxNTEzLjg4MSw5MzAuODcxIDE1MTMuNzk5LDkzMC45NTIgMTUxMy43OTksOTMxLjExNUMxNTEyLjk4Niw5MzAuNzkgMTUxMi4zMzUsOTMwLjYyNyAxNTExLjg0Niw5MzAuNjI3TDE1MTAuODcsOTMxLjExNUwxNTA4LjY3Miw5MzAuODcxTDE1MDcuNDUyLDkzMS4xMTVMMTUwNS45ODcsOTMwLjg3MUMxNTA1LjQ5OSw5MzEuMDM0IDE1MDUuMjU0LDkzMS4xOTcgMTUwNS4yNTQsOTMxLjM1OUwxNTA0Ljc2Niw5MzEuMTE1TDE1MDIuNTY5LDkzMS4xMTVDMTUwMi40MDYsOTMxLjExNSAxNTAyLjMyNSw5MzEuMTk3IDE1MDIuMzI1LDkzMS4zNTlDMTUwMS43OTYsOTMxLjAzNCAxNTAxLjMwOCw5MzAuODcxIDE1MDAuODYsOTMwLjg3MUwxNTAwLjYxNiw5MzAuODcxQzE1MDAuNDUzLDkzMC44NzEgMTUwMC4zNzIsOTMwLjk1MiAxNTAwLjM3Miw5MzEuMTE1TDE0OTkuODgzLDkzMC44NzFDMTQ5OS4zNTQsOTMwLjg3MSAxNDk4Ljk0Nyw5MzAuOTUyIDE0OTguNjYzLDkzMS4xMTVMMTQ5Ny4xOTgsOTMwLjg3MUwxNDk1LjczMyw5MzAuODcxQzE0OTUuMzY3LDkzMC44NzEgMTQ5NS4wNDEsOTMwLjk1MiAxNDk0Ljc1Niw5MzEuMTE1QzE0OTQuNDcyLDkzMC45NTIgMTQ5NC4xNDYsOTMwLjg3MSAxNDkzLjc4LDkzMC44NzFMMTQ5Mi41NTksOTMwLjg3MUMxNDkyLjM5Niw5MzAuODcxIDE0OTIuMzE1LDkzMC45NTIgMTQ5Mi4zMTUsOTMxLjExNUMxNDkxLjk4OSw5MzAuOTUyIDE0OTEuNzQ1LDkzMC44NzEgMTQ5MS41ODMsOTMwLjg3MUMxNDkwLjY4Nyw5MzAuODcxIDE0ODkuNTQ4LDkzMC43OSAxNDg4LjE2NSw5MzAuNjI3QzE0ODYuMjExLDkzMC43OSAxNDg1LjIzNSw5MzEuMDM0IDE0ODUuMjM1LDkzMS4zNTlDMTQ4NC43MDYsOTMxLjAzNCAxNDg0LjIxOCw5MzAuODcxIDE0ODMuNzcsOTMwLjg3MUwxNDgxLjU3Myw5MzAuODcxQzE0ODEuNDEsOTMwLjg3MSAxNDgxLjMyOSw5MzAuOTUyIDE0ODEuMzI5LDkzMS4xMTVDMTQ4MS4wMDMsOTMwLjk1MiAxNDgwLjI3MSw5MzAuNzkgMTQ3OS4xMzEsOTMwLjYyN0MxNDc3LjcwNyw5MzAuNzkgMTQ3Ni40ODcsOTMwLjg3MSAxNDc1LjQ2OSw5MzAuODcxTDE0NzQuNzM3LDkzMC44NzFDMTQ3NC41NzQsOTMwLjg3MSAxNDc0LjQ5Myw5MzAuOTUyIDE0NzQuNDkzLDkzMS4xMTVDMTQ3NC4yMDgsOTMwLjk1MiAxNDczLjIzMSw5MzAuNzkgMTQ3MS41NjMsOTMwLjYyN0MxNDcwLjU4Niw5MzAuODcxIDE0NzAuMDk4LDkzMS4xMTUgMTQ3MC4wOTgsOTMxLjM1OUwxNDY4LjM4OSw5MzEuMTE1TDE0NjUuOTQ4LDkzMS4xMTVMMTQ2NS40Niw5MzEuMzU5QzE0NjUuNDYsOTMxLjIzNyAxNDY1LjIxNSw5MzAuOTkzIDE0NjQuNzI3LDkzMC42MjdDMTQ2NC4zMiw5MzAuODcxIDE0NjMuNDI1LDkzMS4xMTUgMTQ2Mi4wNDIsOTMxLjM1OUwxNDYwLjgyMSw5MzAuNjI3TDE0NjAuNTc3LDkzMC42MjdDMTQ1OS45MjYsOTMwLjk1MiAxNDU5LjYsOTMxLjE5NyAxNDU5LjYsOTMxLjM1OUMxNDU5LjA3MSw5MzEuMDM0IDE0NTguNTgzLDkzMC44NzEgMTQ1OC4xMzUsOTMwLjg3MUwxNDU4LjEzNSw5MzEuMTE1TDE0NTcuNjQ3LDkzMC44NzFMMTQ1Ni45MTUsOTMwLjg3MUwxNDU2LjQyNiw5MzEuMTE1QzE0NTUuOTM4LDkzMC4zODMgMTQ1NS42OTQsOTI5LjgxMyAxNDU1LjY5NCw5MjkuNDA2QzE0NTUuODU3LDkyNy4zNzIgMTQ1NS45MzgsOTI2LjE1MSAxNDU1LjkzOCw5MjUuNzQ0QzE0NTUuOTM4LDkyNC45MyAxNDU1Ljc3NSw5MjQuNTIzIDE0NTUuNDUsOTI0LjUyM0MxNDU1Ljc3NSw5MjMuODcyIDE0NTUuOTM4LDkyMy4zMDMgMTQ1NS45MzgsOTIyLjgxNEwxNDU1LjY5NCw5MjIuODE0TDE0NTUuOTM4LDkyMi4zMjZDMTQ1NS45MzgsOTIxLjc1NiAxNDU1Ljg1Nyw5MjEuMDI0IDE0NTUuNjk0LDkyMC4xMjlMMTQ1NS45MzgsOTE4LjQyQzE0NTUuNzc1LDkxNi44NzQgMTQ1NS42OTQsOTE1LjMyNyAxNDU1LjY5NCw5MTMuNzgxTDE0NTUuNjk0LDkxMy41MzdDMTQ1NS42OTQsOTEzLjM3NCAxNDU1LjYxMyw5MTMuMjkzIDE0NTUuNDUsOTEzLjI5M0MxNDU1Ljc3NSw5MTIuNzY0IDE0NTUuOTM4LDkxMi4zNTcgMTQ1NS45MzgsOTEyLjA3MkMxNDU1LjYxMyw5MTEuNTQzIDE0NTUuNDUsOTExLjEzNiAxNDU1LjQ1LDkxMC44NTJMMTQ1NS42OTQsOTA3LjQzNEwxNDU1LjQ1LDkwNy40MzRDMTQ1NS43NzUsOTA2LjkwNSAxNDU1LjkzOCw5MDYuNDE2IDE0NTUuOTM4LDkwNS45NjlMMTQ1NS45MzgsOTAzLjc3MUMxNDU1LjkzOCw5MDIuOTU4IDE0NTUuNzc1LDkwMi41NTEgMTQ1NS40NSw5MDIuNTUxTDE0NTUuNjk0LDkwMi4wNjJDMTQ1NS42OTQsOTAxLjQ5MyAxNDU1LjYxMyw5MDAuNzYgMTQ1NS40NSw4OTkuODY1QzE0NTUuOTM4LDg5OS4wMTEgMTQ1Ni4xODIsODk4LjE5NyAxNDU2LjE4Miw4OTcuNDI0QzE0NTYuMTgyLDg5Ny4yNjEgMTQ1Ni4xMDEsODk3LjE4IDE0NTUuOTM4LDg5Ny4xOEwxNDU2LjE4Miw4OTYuNjkxTDE0NTYuMTgyLDg5NS45NTlDMTQ1NS44NTcsODk1LjMwOCAxNDU1LjYxMyw4OTQuOTgyIDE0NTUuNDUsODk0Ljk4MkwxNDU1LjY5NCw4OTQuNDk0TDE0NTUuNjk0LDg5My43NjJDMTQ1NS42OTQsODkzLjU5OSAxNDU1LjYxMyw4OTMuNTE4IDE0NTUuNDUsODkzLjUxOEMxNDU1LjkzOCw4OTIuNDYgMTQ1Ni4xODIsODkxLjcyNyAxNDU2LjE4Miw4OTEuMzJMMTQ1Ni4xODIsODkxLjA3NkMxNDU1Ljg1Nyw4OTAuNDI1IDE0NTUuNjEzLDg5MC4xIDE0NTUuNDUsODkwLjFDMTQ1NS43NzUsODg5LjU3MSAxNDU1LjkzOCw4ODkuMDgyIDE0NTUuOTM4LDg4OC42MzVMMTQ1NS45MzgsODg3LjY1OEMxNDU1LjkzOCw4ODcuMDg5IDE0NTUuODU3LDg4Ni4zNTYgMTQ1NS42OTQsODg1LjQ2MUMxNDU1Ljg1Nyw4ODUuMjE3IDE0NTUuOTM4LDg4NC43MjggMTQ1NS45MzgsODgzLjk5NkwxNDU1LjY5NCw4ODMuOTk2TDE0NTUuOTM4LDg4My41MDhMMTQ1NS45MzgsODgzLjI2NEMxNDU1LjkzOCw4ODIuMTI0IDE0NTUuNzc1LDg4MS41NTUgMTQ1NS40NSw4ODEuNTU1QzE0NTUuNzc1LDg4MC43NDEgMTQ1Ni4wMTksODgwLjMzNCAxNDU2LjE4Miw4ODAuMzM0TDE0NTUuOTM4LDg3OS44NDZMMTQ1NS45MzgsODc4LjEzN0MxNDU1LjkzOCw4NzcuOTc0IDE0NTUuNzc1LDg3Ny4zMjMgMTQ1NS40NSw4NzYuMTg0QzE0NTUuNTcyLDg3NS4yMDcgMTQ1NS44MTYsODc0LjcxOSAxNDU2LjE4Miw4NzQuNzE5QzE0NTUuODU3LDg3My45MDUgMTQ1NS42MTMsODczLjQ5OCAxNDU1LjQ1LDg3My40OThDMTQ1NS43NzUsODcyLjY0NCAxNDU1LjkzOCw4NzEuOTkyIDE0NTUuOTM4LDg3MS41NDVDMTQ1NS43NzUsODcxLjA1NyAxNDU1LjYxMyw4NzAuODEyIDE0NTUuNDUsODcwLjgxMkMxNDU1Ljc3NSw4NzAuMjg0IDE0NTUuOTM4LDg2OS44NzcgMTQ1NS45MzgsODY5LjU5MkwxNDU1LjY5NCw4NjguNjE1TDE0NTUuOTM4LDg2OC4xMjdMMTQ1NS40NSw4NjYuOTA2QzE0NTUuNTcyLDg2Ni4yNTUgMTQ1NS43MzUsODY1LjkzIDE0NTUuOTM4LDg2NS45M0wxNDU1LjY5NCw4NjQuOTUzTDE0NTUuOTM4LDg2Mi41MTJDMTQ1NS43NzUsODYyLjAyMyAxNDU1LjYxMyw4NjEuNzc5IDE0NTUuNDUsODYxLjc3OUwxNDU1LjY5NCw4NTguODVMMTQ1NS42OTQsODU1LjY3NkMxNDU1LjY5NCw4NTUuMTA2IDE0NTUuNzc1LDg1NC4zNzQgMTQ1NS45MzgsODUzLjQ3OEMxNDU1LjgxNiw4NTIuODI3IDE0NTUuNjUzLDg1Mi41MDIgMTQ1NS40NSw4NTIuNTAyTDE0NTUuOTM4LDg1MS41MjVDMTQ1NS42MTMsODUwLjk5NiAxNDU1LjQ1LDg1MC41MDggMTQ1NS40NSw4NTAuMDYxTDE0NTUuNDUsODQ5LjgxNkwxNDU1LjkzOCw4NDguMTA3TDE0NTUuNDUsODQ3LjEzMUMxNDU1LjY5NCw4NDcuMTMxIDE0NTYuMTgyLDg0Ni4zOTggMTQ1Ni45MTUsODQ0LjkzNEwxNDU3LjQwMyw4NDQuOTM0TDE0NTguNjI0LDg0NS4xNzhDMTQ1OS4yNzUsODQ1LjA1NiAxNDU5LjYsODQ0Ljg5MyAxNDU5LjYsODQ0LjY4OVpNMTQ4OS44NzQsODUwLjMwNUMxNDg5Ljc5Miw4NTAuNzkzIDE0ODkuMTQxLDg1MS4wMzcgMTQ4Ny45Miw4NTEuMDM3TDE0ODcuMTg4LDg1MS4wMzdDMTQ4Ny4xODgsODUxLjI4MSAxNDg3LjAyNSw4NTEuNjA3IDE0ODYuNyw4NTIuMDE0QzE0ODYuNzQsODUzLjE1MyAxNDg2LjkwMyw4NTMuNzIzIDE0ODcuMTg4LDg1My43MjNDMTQ4Ni44NjMsODU0LjIxMSAxNDg2LjcsODU0Ljc4MSAxNDg2LjcsODU1LjQzMkMxNDg2Ljc0LDg1Ni43MzQgMTQ4Ni45MDMsODU3LjM4NSAxNDg3LjE4OCw4NTcuMzg1TDE0ODYuOTQ0LDg1Ny44NzNMMTQ4Ni45NDQsODU4LjYwNUMxNDg2Ljk0NCw4NTguNzY4IDE0ODcuMDI1LDg1OC44NSAxNDg3LjE4OCw4NTguODVMMTQ4Ni43LDg2MC41NTlDMTQ4Ny4xODgsODYxLjM3MiAxNDg3LjQzMiw4NjIuMTg2IDE0ODcuNDMyLDg2M0wxNDg3LjQzMiw4NjMuNzMyTDE0ODguODk3LDg2My43MzJDMTQ4OS4wNiw4NjMuNzMyIDE0ODkuMTQxLDg2My42NTEgMTQ4OS4xNDEsODYzLjQ4OEMxNDg5LjY3LDg2My44MTQgMTQ5MC4xNTgsODYzLjk3NyAxNDkwLjYwNiw4NjMuOTc3TDE0OTAuODUsODYzLjk3N0MxNDkxLjE3Niw4NjMuOTc3IDE0OTEuMzM4LDg2My44MTQgMTQ5MS4zMzgsODYzLjQ4OEMxNDkyLjg0NCw4NjMuODE0IDE0OTUuMzY3LDg2NC4wNTggMTQ5OC45MDcsODY0LjIyMUwxNDk5Ljg4Myw4NjMuNzMyTDE1MDEuNTkyLDg2My45NzdDMTUwMy4wNTcsODYzLjg1NCAxNTAzLjc5LDg2My42OTIgMTUwMy43OSw4NjMuNDg4TDE1MDUuMDEsODY0LjIyMUMxNTA1LjQxNyw4NjQuMjIxIDE1MDYuMTUsODY0LjA1OCAxNTA3LjIwOCw4NjMuNzMyQzE1MDcuMjQ4LDg2NC4wNTggMTUwNy40MTEsODY0LjIyMSAxNTA3LjY5Niw4NjQuMjIxQzE1MDkuODkzLDg2My44OTUgMTUxMS4yNzcsODYzLjczMiAxNTExLjg0Niw4NjMuNzMyQzE1MTIuNDU3LDg2NC4wNTggMTUxMy4xMDgsODY0LjIyMSAxNTEzLjc5OSw4NjQuMjIxTDE1MTQuNTMyLDg2NC4yMjFDMTUxNS4xODMsODYzLjI0NCAxNTE2LjE1OSw4NjIuNzU2IDE1MTcuNDYxLDg2Mi43NTZDMTUxNy40NjEsODYyLjEwNSAxNTE4LjE5NCw4NjEuMjkxIDE1MTkuNjU5LDg2MC4zMTRMMTUxOS42NTksODU4LjYwNUMxNTE5LjY1OSw4NTguNDQzIDE1MTkuNTc3LDg1OC4zNjEgMTUxOS40MTUsODU4LjM2MUwxNTE5LjY1OSw4NTcuODczQzE1MTkuNjU5LDg1NC40NTUgMTUxOC43NjQsODUyLjc0NiAxNTE2Ljk3Myw4NTIuNzQ2QzE1MTYuOTczLDg1Mi4zOCAxNTE2LjA3OCw4NTEuNjQ3IDE1MTQuMjg4LDg1MC41NDlMMTUxMy43OTksODUwLjU0OUMxNTEzLjQ3NCw4NTAuNTg5IDE1MTMuMzExLDg1MC43NTIgMTUxMy4zMTEsODUxLjAzN0MxNTEyLjc4Miw4NTAuNzEyIDE1MTIuMjk0LDg1MC41NDkgMTUxMS44NDYsODUwLjU0OUwxNTEwLjEzNyw4NTEuMDM3TDE1MDkuMTYxLDg1MS4wMzdDMTUwNi44MDEsODUwLjcxMiAxNTA1LjQ5OSw4NTAuNTQ5IDE1MDUuMjU0LDg1MC41NDlDMTUwNC45MjksODUwLjU0OSAxNTA0Ljc2Niw4NTAuNjMgMTUwNC43NjYsODUwLjc5M0wxNTAzLjU0NSw4NTAuNTQ5TDE1MDEuNTkyLDg1MC41NDlDMTUwMS4yMjYsODUwLjU0OSAxNTAwLjkwMSw4NTAuNjMgMTUwMC42MTYsODUwLjc5M0MxNTAwLjMzMSw4NTAuNjMgMTUwMC4wMDUsODUwLjU0OSAxNDk5LjYzOSw4NTAuNTQ5TDE0OTguMTc0LDg1MC43OTNDMTQ5Ny4yNzksODUwLjYzIDE0OTYuNjI4LDg1MC41NDkgMTQ5Ni4yMjEsODUwLjU0OUwxNDk0LjAyNCw4NTAuNzkzQzE0OTEuOTQ5LDg1MC40NjcgMTQ5MC41NjUsODUwLjMwNSAxNDg5Ljg3NCw4NTAuMzA1Wk0xNDcyLjc4NCw4NTEuMDM3QzE0NzEuODg5LDg1MC44NzQgMTQ3MS4yMzgsODUwLjc5MyAxNDcwLjgzMSw4NTAuNzkzQzE0NjcuNDEzLDg1MS45MzIgMTQ2NS43MDQsODUyLjc0NiAxNDY1LjcwNCw4NTMuMjM0QzE0NjUuNzA0LDg1My42MDEgMTQ2NS4yOTcsODU0LjMzMyAxNDY0LjQ4Myw4NTUuNDMyTDE0NjQuNDgzLDg1NS45MkMxNDY0LjQ4Myw4NTYuMjg2IDE0NjQuNTY0LDg1Ni42MTIgMTQ2NC43MjcsODU2Ljg5NkwxNDYzLjk5NSw4NjAuMzE0TDE0NjQuNzI3LDg2MS4yOTFMMTQ2NC43MjcsODYyLjI2OEMxNDY0LjQwMiw4NjMuNDA3IDE0NjQuMjM5LDg2NC4wNTggMTQ2NC4yMzksODY0LjIyMUMxNDY0LjIzOSw4NjQuNTg3IDE0NjQuMzIsODY0LjkxMiAxNDY0LjQ4Myw4NjUuMTk3TDE0NjQuMjM5LDg2Ni42NjJMMTQ2NC4yMzksODY3LjE1TDE0NjQuNzI3LDg2Ny44ODNMMTQ2NC43MjcsODcwLjMyNEwxNDY0LjIzOSw4NzIuMDMzTDE0NjQuNDgzLDg3My4yNTRMMTQ2NC4yMzksODc0LjQ3NUMxNDY0LjIzOSw4NzQuNTU2IDE0NjQuMzIsODc1LjYxNCAxNDY0LjQ4Myw4NzcuNjQ4QzE0NjQuNDgzLDg3Ny44OTMgMTQ2NC40MDIsODc4Ljg2OSAxNDY0LjIzOSw4ODAuNTc4TDE0NjQuNDgzLDg4MS4wNjZDMTQ2NC4zMiw4ODEuMzUxIDE0NjQuMjM5LDg4MS42NzcgMTQ2NC4yMzksODgyLjA0M0wxNDY0LjIzOSw4ODIuNzc1QzE0NjQuNTY0LDg4My45MTUgMTQ2NC43MjcsODg0LjU2NiAxNDY0LjcyNyw4ODQuNzI4QzE0NjQuNzI3LDg4NS4yNTcgMTQ2NC40ODMsODg1LjgyNyAxNDYzLjk5NSw4ODYuNDM3TDE0NjMuOTk1LDg4Ni45MjZDMTQ2NC4zMiw4ODguNTEzIDE0NjQuNDgzLDg4OS40MDggMTQ2NC40ODMsODg5LjYxMUwxNDYzLjk5NSw4OTAuMzQ0TDE0NjMuOTk1LDg5MS4wNzZDMTQ2My45OTUsODkxLjQ0MiAxNDY0LjA3Niw4OTEuNzY4IDE0NjQuMjM5LDg5Mi4wNTNDMTQ2NC4wNzYsODkyLjMzOCAxNDYzLjk5NSw4OTIuNjYzIDE0NjMuOTk1LDg5My4wMjlDMTQ2NC40ODMsODk2LjA4MSAxNDY0LjcyNyw4OTguMTE2IDE0NjQuNzI3LDg5OS4xMzNDMTQ2NC4yMzksODk5LjkwNiAxNDYzLjk5NSw5MDAuOTY0IDE0NjMuOTk1LDkwMi4zMDdDMTQ2NC4zMiw5MDIuMzQ3IDE0NjQuNDgzLDkwMi41MSAxNDY0LjQ4Myw5MDIuNzk1TDE0NjQuNDgzLDkwMy4wMzlMMTQ2My45OTUsOTAzLjc3MUMxNDYzLjk5NSw5MDQuMyAxNDY0LjIzOSw5MDQuODcgMTQ2NC43MjcsOTA1LjQ4TDE0NjQuNzI3LDkwNS45NjlDMTQ2NC40MDIsOTA3LjEwOCAxNDY0LjIzOSw5MDcuNzU5IDE0NjQuMjM5LDkwNy45MjJMMTQ2NC4yMzksOTA4Ljg5OEMxNDY0LjIzOSw5MDkuMzQ2IDE0NjQuNDAyLDkwOS44MzQgMTQ2NC43MjcsOTEwLjM2M0MxNDY0LjcyNyw5MTAuNzcgMTQ2NC42NDYsOTExLjQyMSAxNDY0LjQ4Myw5MTIuMzE2QzE0NjQuNjQ2LDkxNC41NTQgMTQ2NC43MjcsOTE1LjkzOCAxNDY0LjcyNyw5MTYuNDY3QzE0NjQuNTY0LDkxOC43NDUgMTQ2NC40ODMsOTIwLjIxIDE0NjQuNDgzLDkyMC44NjFDMTQ2Ni41NTgsOTI0LjI3OSAxNDcwLjc5LDkyNS45ODggMTQ3Ny4xNzgsOTI1Ljk4OEMxNDc3LjI2LDkyNS45ODggMTQ3Ny41ODUsOTI1LjkwNyAxNDc4LjE1NSw5MjUuNzQ0QzE0NzguODA2LDkyNS45MDcgMTQ3OS40NTcsOTI1Ljk4OCAxNDgwLjEwOCw5MjUuOTg4QzE0ODAuNDMzLDkyNS40NTkgMTQ4MC41OTYsOTI1LjA1MiAxNDgwLjU5Niw5MjQuNzY4TDE0ODAuMzUyLDkyMy4wNTlMMTQ4MC41OTYsOTIxLjM1QzE0ODAuNDMzLDkxOS44MDMgMTQ4MC4zNTIsOTE4LjI1NyAxNDgwLjM1Miw5MTYuNzExTDE0ODAuMzUyLDkxNi40NjdDMTQ4MC4zNTIsOTE2LjMwNCAxNDgwLjI3MSw5MTYuMjIzIDE0ODAuMTA4LDkxNi4yMjNDMTQ4MC40MzMsOTE1LjY5NCAxNDgwLjU5Niw5MTUuMjg3IDE0ODAuNTk2LDkxNS4wMDJDMTQ4MC4yNzEsOTE0LjQ3MyAxNDgwLjEwOCw5MTMuOTg1IDE0ODAuMTA4LDkxMy41MzdMMTQ4MC4xMDgsOTEzLjI5M0MxNDgwLjEwOCw5MTIuNjAxIDE0ODAuMTg5LDkxMS43MDYgMTQ4MC4zNTIsOTEwLjYwN0wxNDgwLjEwOCw5MTAuMTE5TDE0ODAuMzUyLDkwOS42MzFDMTQ4MC4xODksOTA3LjkyMiAxNDgwLjEwOCw5MDYuNTM4IDE0ODAuMTA4LDkwNS40OEwxNDgwLjM1Miw5MDMuNzcxQzE0ODAuMTg5LDkwMy40NDYgMTQ4MC4xMDgsOTAzLjIwMiAxNDgwLjEwOCw5MDMuMDM5TDE0ODAuMzUyLDkwMS44MThMMTQ4MC4xMDgsOTAwLjg0MkMxNDgwLjEwOCw5MDAuNTU3IDE0ODAuMjcxLDg5OS45MDYgMTQ4MC41OTYsODk4Ljg4OUMxNDgwLjI3MSw4OTguMjc4IDE0ODAuMTA4LDg5Ny41NDYgMTQ4MC4xMDgsODk2LjY5MUMxNDgwLjQzMyw4OTUuNjMzIDE0ODAuNTk2LDg5NC45MDEgMTQ4MC41OTYsODk0LjQ5NEwxNDgwLjU5Niw4OTQuMjVDMTQ4MC41OTYsODkzLjQzNiAxNDgwLjQzMyw4OTMuMDI5IDE0ODAuMTA4LDg5My4wMjlDMTQ4MC40MzMsODkyLjUgMTQ4MC41OTYsODkyLjAxMiAxNDgwLjU5Niw4OTEuNTY0TDE0ODAuNTk2LDg5MC41ODhDMTQ4MC41OTYsODkwLjAxOCAxNDgwLjUxNSw4ODkuMjg2IDE0ODAuMzUyLDg4OC4zOTFDMTQ4MC41MTUsODg4LjE0NiAxNDgwLjU5Niw4ODcuNjU4IDE0ODAuNTk2LDg4Ni45MjZMMTQ4MC4zNTIsODg2LjkyNkwxNDgwLjU5Niw4ODYuNDM3TDE0ODAuNTk2LDg4Ni4xOTNDMTQ4MC41OTYsODg1LjA1NCAxNDgwLjQzMyw4ODQuNDg0IDE0ODAuMTA4LDg4NC40ODRDMTQ4MC40MzMsODgzLjY3MSAxNDgwLjY3OCw4ODMuMjY0IDE0ODAuODQsODgzLjI2NEwxNDgwLjEwOCw4NzkuNjAyQzE0ODAuMjcxLDg3OC4yMTggMTQ4MC4zNTIsODc3LjE2IDE0ODAuMzUyLDg3Ni40MjhMMTQ4MC4xMDgsODc2LjQyOEMxNDgwLjQzMyw4NzUuNTczIDE0ODAuNTk2LDg3NC45MjIgMTQ4MC41OTYsODc0LjQ3NUMxNDgwLjQzMyw4NzMuOTg2IDE0ODAuMjcxLDg3My43NDIgMTQ4MC4xMDgsODczLjc0MkwxNDgwLjU5Niw4NzIuNzY2QzE0ODAuNDc0LDg3MC45NzUgMTQ4MC4zMTEsODcwLjA4IDE0ODAuMTA4LDg3MC4wOEwxNDgwLjU5Niw4NjYuNDE4TDE0ODAuMTA4LDg2NS4xOTdDMTQ4MC4yNzEsODYzLjQwNyAxNDgwLjM1Miw4NjEuODYxIDE0ODAuMzUyLDg2MC41NTlMMTQ4MC4zNTIsODU4LjYwNUMxNDgwLjM1Miw4NTguMDM2IDE0ODAuNDMzLDg1Ny4zMDMgMTQ4MC41OTYsODU2LjQwOEMxNDgwLjQ3NCw4NTUuNzU3IDE0ODAuMzExLDg1NS40MzIgMTQ4MC4xMDgsODU1LjQzMkwxNDgwLjU5Niw4NTQuNDU1QzE0ODAuMjcxLDg1My45MjYgMTQ4MC4xMDgsODUzLjQzOCAxNDgwLjEwOCw4NTIuOTlMMTQ4MC4zNTIsODUxLjI4MUMxNDgwLjA2Nyw4NTEuMTE4IDE0NzguOTI4LDg1MC44NzQgMTQ3Ni45MzQsODUwLjU0OUwxNDcyLjc4NCw4NTEuMDM3Wk0xNDg3LjQzMiw4ODEuMzExQzE0ODYuOTQ0LDg4My41MDggMTQ4Ni43LDg4NC42NDcgMTQ4Ni43LDg4NC43MjhMMTQ4Ni45NDQsODg0LjcyOEwxNDg2LjcsODg1LjIxN0wxNDg2LjcsODg1LjcwNUMxNDg2Ljc0LDg4Ni42NDEgMTQ4Ni45ODUsODg3LjUzNiAxNDg3LjQzMiw4ODguMzkxQzE0ODcuMTA3LDg4OS4wNDIgMTQ4Ni45NDQsODg5LjkzNyAxNDg2Ljk0NCw4OTEuMDc2TDE0ODYuOTQ0LDg5My4wMjlDMTQ4Ni45NDQsODkzLjE5MiAxNDg3LjAyNSw4OTMuMjczIDE0ODcuMTg4LDg5My4yNzNMMTQ4Ni45NDQsODkzLjc2MkwxNDg2Ljk0NCw4OTQuNzM4TDE0ODkuMTQxLDg5NC43MzhDMTQ5MC4yOCw4OTQuNDEzIDE0OTAuOTMyLDg5NC4yNSAxNDkxLjA5NCw4OTQuMjVMMTQ5NC4wMjQsODk0LjI1QzE0OTQuMzQ5LDg5NC4yOTEgMTQ5NC41MTIsODk0LjQ1MyAxNDk0LjUxMiw4OTQuNzM4QzE0OTYuNDI1LDg5NC41NzUgMTQ5Ny44MDgsODk0LjQ5NCAxNDk4LjY2Myw4OTQuNDk0TDE0OTguOTA3LDg5NC40OTRDMTQ5OS43MjEsODk0LjQ5NCAxNTAwLjk0MSw4OTQuNTc1IDE1MDIuNTY5LDg5NC43MzhMMTUwMi41NjksODk0LjQ5NEwxNTAzLjA1Nyw4OTQuNzM4TDE1MDMuNTQ1LDg5NC43MzhDMTUwNC4zNTksODk0LjczOCAxNTA1LjU4LDg5NC44MiAxNTA3LjIwOCw4OTQuOTgyQzE1MDcuNTMzLDg5NC4wODcgMTUwOC45MTcsODkzLjUxOCAxNTExLjM1OCw4OTMuMjczQzE1MTEuOTI4LDg5Mi42NjMgMTUxMi41NzksODkxLjAzNSAxNTEzLjMxMSw4ODguMzkxQzE1MTIuNjE5LDg4NC44MSAxNTExLjMxNyw4ODMuMDIgMTUwOS40MDUsODgzLjAyQzE1MDguOTE3LDg4Mi4zNjggMTUwOC4xMDMsODgxLjc5OSAxNTA2Ljk2Myw4ODEuMzExTDE1MDUuNzQzLDg4MS4zMTFDMTUwNS41OCw4ODEuMzExIDE1MDUuNDk5LDg4MS4zOTIgMTUwNS40OTksODgxLjU1NUwxNTA1LjAxLDg4MS4zMTFMMTUwNC41MjIsODgxLjMxMUMxNTAzLjQyMyw4ODEuNDczIDE1MDIuODU0LDg4MS43MTcgMTUwMi44MTMsODgyLjA0M0wxNDk5LjM5NSw4ODEuMzExTDE0OTYuOTU0LDg4Mi4wNDNDMTQ5Ni40MjUsODgxLjcxNyAxNDk1LjkzNiw4ODEuNTU1IDE0OTUuNDg5LDg4MS41NTVDMTQ5NC4zNDksODgxLjU1NSAxNDkzLjc4LDg4MS43MTcgMTQ5My43OCw4ODIuMDQzQzE0OTMuMjUxLDg4MS43MTcgMTQ5Mi43NjMsODgxLjU1NSAxNDkyLjMxNSw4ODEuNTU1TDE0OTEuMDk0LDg4MS41NTVDMTQ5MC43MjgsODgxLjU1NSAxNDkwLjQwMyw4ODEuNjM2IDE0OTAuMTE4LDg4MS43OTlDMTQ4OS41ODksODgxLjQ3MyAxNDg5LjEsODgxLjMxMSAxNDg4LjY1Myw4ODEuMzExTDE0ODcuNDMyLDg4MS4zMTFaTTE1MDAuMzcyLDkxMi44MDVDMTQ5OC41ODEsOTEyLjQ3OSAxNDk3LjAzNSw5MTIuMzE2IDE0OTUuNzMzLDkxMi4zMTZDMTQ5NS43MzMsOTEyLjU2MSAxNDk1LjQ4OSw5MTIuODA1IDE0OTUuMDAxLDkxMy4wNDlDMTQ5NC40NzIsOTEyLjcyMyAxNDk0LjA2NSw5MTIuNTYxIDE0OTMuNzgsOTEyLjU2MUwxNDkyLjA3MSw5MTIuODA1QzE0OTEuNTQyLDkxMi40NzkgMTQ5MS4wNTQsOTEyLjMxNiAxNDkwLjYwNiw5MTIuMzE2QzE0ODkuNTg5LDkxMi42NDIgMTQ4OC45MzgsOTEyLjgwNSAxNDg4LjY1Myw5MTIuODA1TDE0ODcuMTg4LDkxMi44MDVDMTQ4Ny4wMjUsOTEzLjA4OSAxNDg2Ljk0NCw5MTMuNDE1IDE0ODYuOTQ0LDkxMy43ODFMMTQ4Ni45NDQsOTE0LjI3NEMxNDg2Ljk0NCw5MTQuNDM5IDE0ODcuMDI1LDkxNC41MjEgMTQ4Ny4xODgsOTE0LjUyMUwxNDg2Ljk0NCw5MTUuMDE0QzE0ODcuMDI1LDkxNi44MjMgMTQ4Ny4xODgsOTE3LjcyOCAxNDg3LjQzMiw5MTcuNzI4TDE0ODcuMTg4LDkxOC4yMjJMMTQ4Ny4xODgsOTE5LjQ1NUMxNDg3LjE4OCw5MTkuNjE5IDE0ODcuMjY5LDkxOS43MDIgMTQ4Ny40MzIsOTE5LjcwMkMxNDg3LjEwNyw5MjAuMjM2IDE0ODYuOTQ0LDkyMC42NDcgMTQ4Ni45NDQsOTIwLjkzNUMxNDg3LjI2OSw5MjEuNDY5IDE0ODcuNDMyLDkyMS45NjMgMTQ4Ny40MzIsOTIyLjQxNUMxNDg2Ljk0NCw5MjMuNjA3IDE0ODYuNyw5MjQuMjY1IDE0ODYuNyw5MjQuMzg4QzE0ODYuNyw5MjUuMjUxIDE0ODcuNzU4LDkyNS42ODMgMTQ4OS44NzQsOTI1LjY4M0MxNDg5Ljg3NCw5MjUuODQ2IDE0ODkuOTU1LDkyNS45MjcgMTQ5MC4xMTgsOTI1LjkyN0MxNDkwLjI4LDkyNS45MjcgMTQ5MC45MzIsOTI1Ljc4NSAxNDkyLjA3MSw5MjUuNUwxNDk1LjI0NSw5MjUuNUMxNDk2LjQyNSw5MjUuODI1IDE0OTcuMDc2LDkyNS45ODggMTQ5Ny4xOTgsOTI1Ljk4OEMxNDk3LjYwNSw5MjUuOTg4IDE0OTguMzM3LDkyNS44MjUgMTQ5OS4zOTUsOTI1LjVDMTQ5OS45MjQsOTI1LjgyNSAxNTAwLjQxMiw5MjUuOTg4IDE1MDAuODYsOTI1Ljk4OEwxNTAyLjgxMyw5MjUuOTg4QzE1MDMuMDk4LDkyNS45ODggMTUwMy45MTIsOTI1LjY2MyAxNTA1LjI1NCw5MjUuMDEyQzE1MDYuNDM0LDkyNS4zMzcgMTUwOC4wNjIsOTI1LjU4MSAxNTEwLjEzNyw5MjUuNzQ0QzE1MTUuODM0LDkyNC44MDggMTUxOC42ODIsOTIzLjUwNiAxNTE4LjY4Miw5MjEuODM4QzE1MTguOTI2LDkyMS44MzggMTUxOS4zMzMsOTIxLjM1IDE1MTkuOTAzLDkyMC4zNzNMMTUxOS45MDMsOTE5LjE1MkMxNTE5LjkwMyw5MTguOTkgMTUxOS44MjIsOTE4LjkwOCAxNTE5LjY1OSw5MTguOTA4TDE1MTkuOTAzLDkxOC40MkwxNTE5LjkwMyw5MTcuNDQzQzE1MTkuMjExLDkxNi44NzQgMTUxOC4zOTcsOTE1LjczNCAxNTE3LjQ2MSw5MTQuMDI1QzE1MTYuMjgxLDkxMy4zNzQgMTUxNC43MzUsOTEyLjg4NiAxNTEyLjgyMyw5MTIuNTYxQzE1MTIuNjYsOTEyLjU2MSAxNTEyLjQxNiw5MTIuNjQyIDE1MTIuMDksOTEyLjgwNUMxNTExLjgwNiw5MTIuNjQyIDE1MTEuNDgsOTEyLjU2MSAxNTExLjExNCw5MTIuNTYxTDE1MDkuNDA1LDkxMi44MDVDMTUwOC43OTQsOTEyLjQ3OSAxNTA4LjE0Myw5MTIuMzE2IDE1MDcuNDUyLDkxMi4zMTZMMTUwNy4yMDgsOTEyLjMxNkMxNTA2Ljg4Miw5MTIuMzY3IDE1MDYuNzE5LDkxMi41NSAxNTA2LjcxOSw5MTIuODY2TDE1MDUuNDk5LDkxMi42MjJDMTUwNC42ODUsOTEyLjYyMiAxNTA0LjI3OCw5MTIuNzY0IDE1MDQuMjc4LDkxMy4wNDlDMTUwMi45NzYsOTEyLjM5OCAxNTAyLjA4MSw5MTIuMDcyIDE1MDEuNTkyLDkxMi4wNzJMMTUwMS4xMDQsOTEyLjA3MkMxNTAwLjg2LDkxMi4wNzIgMTUwMC42MTYsOTEyLjMxNiAxNTAwLjM3Miw5MTIuODA1WiIgc3R5bGU9ImZpbGw6cmdiKDEyOCwxMjgsMTI4KTtmaWxsLXJ1bGU6bm9uemVybzsiLz4KICAgICAgICAgICAgPHBhdGggZD0iTTE1MzEuNjIyLDg0NC42ODlDMTUzMi4zOTUsODQ1LjAxNSAxNTMzLjM3MSw4NDUuMTc4IDE1MzQuNTUxLDg0NS4xNzhDMTUzNC43NTUsODQ1LjE3OCAxNTM1LjU2OSw4NDUuMDk2IDE1MzYuOTkzLDg0NC45MzRDMTUzNy42NDQsODQ1LjA1NiAxNTM3Ljk2OSw4NDUuMjE4IDE1MzcuOTY5LDg0NS40MjJDMTUzOS4xMDksODQ1LjI1OSAxNTM5Ljg0MSw4NDUuMDk2IDE1NDAuMTY3LDg0NC45MzRMMTU0MS44NzYsODQ1LjE3OEMxNTQyLjI4Miw4NDUuMTc4IDE1NDIuOTMzLDg0NS4wOTYgMTU0My44MjksODQ0LjkzNEMxNTQ0LjY4Myw4NDUuMDk2IDE1NDUuNDk3LDg0NS4xNzggMTU0Ni4yNyw4NDUuMTc4QzE1NDcuNTcyLDg0NS4xNzggMTU0OC4yMjMsODQ1LjAxNSAxNTQ4LjIyMyw4NDQuNjg5QzE1NDguODM0LDg0NS4wMTUgMTU0OS41NjYsODQ1LjE3OCAxNTUwLjQyLDg0NS4xNzhMMTU1MC45MDksODQ0LjkzNEwxNTUxLjM5Nyw4NDUuMTc4QzE1NTIuMDQ4LDg0NS4wNTYgMTU1Mi4zNzQsODQ0Ljg5MyAxNTUyLjM3NCw4NDQuNjg5TDE1NTMuNTk0LDg0NC45MzRMMTU1NC41NzEsODQ0LjkzNEMxNTU1LjM4NSw4NDQuOTM0IDE1NTYuNjA1LDg0NS4wMTUgMTU1OC4yMzMsODQ1LjE3OEwxNTU4LjIzMyw4NDQuOTM0TDE1NTguNzIxLDg0NS4xNzhDMTU1OS41MzUsODQ1LjE3OCAxNTU5Ljk0Miw4NDUuMDE1IDE1NTkuOTQyLDg0NC42ODlDMTU2MC45MTksODQ1LjAxNSAxNTYyLjEzOSw4NDUuMTc4IDE1NjMuNjA0LDg0NS4xNzhDMTU2NC4wOTIsODQ1LjAxNSAxNTY0LjMzNiw4NDQuODUyIDE1NjQuMzM2LDg0NC42ODlDMTU2NC44NjUsODQ1LjAxNSAxNTY1LjM1NCw4NDUuMTc4IDE1NjUuODAxLDg0NS4xNzhMMTU2Ni4wNDUsODQ1LjE3OEwxNTY3LjUxLDg0NC45MzRDMTU2Ny43OTUsODQ1LjA5NiAxNTY4LjIwMiw4NDUuMTc4IDE1NjguNzMxLDg0NS4xNzhMMTU2OS43MDgsODQ0LjY4OUMxNTcxLjA5MSw4NDQuODUyIDE1NzIuMjMsODQ0LjkzNCAxNTczLjEyNiw4NDQuOTM0QzE1NzMuMjg4LDg0NC45MzQgMTU3My4zNyw4NDQuODUyIDE1NzMuMzcsODQ0LjY4OUMxNTc0LjAyMSw4NDUuMDE1IDE1NzQuOTE2LDg0NS4xNzggMTU3Ni4wNTUsODQ1LjE3OEwxNTc3LjAzMiw4NDUuMTc4QzE1NzcuMTk1LDg0NS4xNzggMTU3Ny4yNzYsODQ1LjA5NiAxNTc3LjI3Niw4NDQuOTM0TDE1NzcuNzY0LDg0NS4xNzhMMTU3OS45NjEsODQ1LjE3OEMxNTgwLjc3NSw4NDUuMTc4IDE1ODEuMTgyLDg0NS4wMTUgMTU4MS4xODIsODQ0LjY4OUwxNTgyLjE1OSw4NDUuMTc4QzE1ODMuNDYxLDg0NS4wNTYgMTU4NC4xMTIsODQ0Ljg5MyAxNTg0LjExMiw4NDQuNjg5QzE1ODQuODQ0LDg0NS4wMTUgMTU4NS42NTgsODQ1LjE3OCAxNTg2LjU1Myw4NDUuMTc4TDE1ODYuNTUzLDg0NC45MzRMMTU4Ny4wNDIsODQ1LjE3OEwxNTg3Ljc3NCw4NDUuMTc4QzE1ODcuOTM3LDg0NS4xNzggMTU4OC4wMTgsODQ1LjA5NiAxNTg4LjAxOCw4NDQuOTM0TDE1ODguNTA2LDg0NS4xNzhMMTU4OS43MjcsODQ1LjE3OEMxNTkwLjU0MSw4NDUuMTc4IDE1OTAuOTQ4LDg0NS4wMTUgMTU5MC45NDgsODQ0LjY4OUMxNTkxLjQ3Nyw4NDUuMDE1IDE1OTEuOTY1LDg0NS4xNzggMTU5Mi40MTMsODQ1LjE3OEwxNTkzLjE0NSw4NDUuMTc4QzE1OTMuOTU5LDg0NS4xNzggMTU5NC4zNjYsODQ1LjAxNSAxNTk0LjM2Niw4NDQuNjg5QzE1OTYuNDgyLDg0NS4wNTYgMTU5Ny41NCw4NDUuMyAxNTk3LjU0LDg0NS40MjJDMTU5OC4zNTMsODQ1LjA5NiAxNTk4Ljc2LDg0NC44NTIgMTU5OC43Niw4NDQuNjg5TDE1OTkuMjQ5LDg0NC45MzRMMTU5OS45ODEsODQ0LjkzNEMxNjAwLjE0NCw4NDQuOTM0IDE2MDAuMjI1LDg0NC44NTIgMTYwMC4yMjUsODQ0LjY4OUMxNjAwLjYzMiw4NDQuNjg5IDE2MDEuMjgzLDg0NS4zNCAxNjAyLjE3OCw4NDYuNjQzQzE2MDEuODUzLDg0Ny4xNzIgMTYwMS42OSw4NDcuNTc4IDE2MDEuNjksODQ3Ljg2M0MxNjAxLjg1Myw4NDguMzUyIDE2MDIuMDE2LDg0OC41OTYgMTYwMi4xNzgsODQ4LjU5NkMxNjAxLjY5LDg0OS40MDkgMTYwMS40NDYsODUwLjA2MSAxNjAxLjQ0Niw4NTAuNTQ5QzE2MDEuNDg3LDg1MS4yIDE2MDEuNjQ5LDg1MS41MjUgMTYwMS45MzQsODUxLjUyNUMxNjAxLjYwOSw4NTIuMDU0IDE2MDEuNDQ2LDg1Mi41NDMgMTYwMS40NDYsODUyLjk5QzE2MDEuNDQ2LDg1My44MDQgMTYwMS42MDksODU0LjIxMSAxNjAxLjkzNCw4NTQuMjExQzE2MDEuNjA5LDg1NC42OTkgMTYwMS40NDYsODU1LjI2OSAxNjAxLjQ0Niw4NTUuOTJDMTYwMS40ODcsODU3LjIyMiAxNjAxLjY0OSw4NTcuODczIDE2MDEuOTM0LDg1Ny44NzNMMTYwMS42OSw4NTguMzYxTDE2MDEuNjksODU5LjA5NEMxNjAxLjY5LDg1OS4yNTYgMTYwMS43NzEsODU5LjMzOCAxNjAxLjkzNCw4NTkuMzM4TDE2MDEuNDQ2LDg2MS4wNDdDMTYwMS45MzQsODYxLjg2MSAxNjAyLjE3OCw4NjIuNjc0IDE2MDIuMTc4LDg2My40ODhDMTYwMi4xNzgsODYzLjk3NyAxNjAxLjkzNCw4NjUuMTE2IDE2MDEuNDQ2LDg2Ni45MDZMMTYwMS40NDYsODY3LjE1QzE2MDEuNDQ2LDg2Ny4zMTMgMTYwMS41MjcsODY3LjM5NSAxNjAxLjY5LDg2Ny4zOTVDMTYwMS41MjcsODY3LjcyIDE2MDEuNDQ2LDg2Ny45NjQgMTYwMS40NDYsODY4LjEyN0MxNjAxLjgxMiw4NjkuOTE3IDE2MDIuMDU2LDg3MC44MTIgMTYwMi4xNzgsODcwLjgxMkwxNjAxLjQ0Niw4NzIuMDMzQzE2MDEuNjksODczLjk4NiAxNjAxLjkzNCw4NzQuOTYzIDE2MDIuMTc4LDg3NC45NjNDMTYwMS44NTMsODc1Ljc3NyAxNjAxLjY5LDg3Ni40MjggMTYwMS42OSw4NzYuOTE2QzE2MDEuNjksODc2Ljk5NyAxNjAxLjg1Myw4NzcuODkzIDE2MDIuMTc4LDg3OS42MDJDMTYwMS44NTMsODgwLjEzMSAxNjAxLjY5LDg4MC41MzcgMTYwMS42OSw4ODAuODIyQzE2MDIuMDE2LDg4MS4zNTEgMTYwMi4xNzgsODgxLjgzOSAxNjAyLjE3OCw4ODIuMjg3QzE2MDEuNjksODgzLjgzMyAxNjAxLjQ0Niw4ODQuODEgMTYwMS40NDYsODg1LjIxN0wxNjAxLjY5LDg4NS4yMTdMMTYwMS40NDYsODg1LjcwNUwxNjAxLjQ0Niw4ODYuMTkzQzE2MDEuNDg3LDg4Ny4xMjkgMTYwMS43MzEsODg4LjAyNCAxNjAyLjE3OCw4ODguODc5QzE2MDEuODUzLDg4OS41MyAxNjAxLjY5LDg5MC40MjUgMTYwMS42OSw4OTEuNTY0TDE2MDEuNjksODkzLjUxOEMxNjAxLjY5LDg5My42OCAxNjAxLjc3MSw4OTMuNzYyIDE2MDEuOTM0LDg5My43NjJMMTYwMS42OSw4OTQuMjVMMTYwMS42OSw4OTQuNDk0QzE2MDEuNzMxLDg5NS4zMDggMTYwMS44OTMsODk1LjcxNSAxNjAyLjE3OCw4OTUuNzE1TDE2MDEuOTM0LDg5Ni4yMDNMMTYwMS45MzQsODk3LjkxMkMxNjAxLjkzNCw4OTguMDc1IDE2MDIuMDE2LDg5OC4xNTYgMTYwMi4xNzgsODk4LjE1NkwxNjAxLjY5LDg5OS4xMzNMMTYwMS45MzQsOTAwLjM1M0MxNjAxLjYwOSw5MDIuNzk1IDE2MDEuNDQ2LDkwNC41ODUgMTYwMS40NDYsOTA1LjcyNUwxNjAxLjY5LDkwNS43MjVMMTYwMS40NDYsOTA2LjIxM0MxNjAxLjU2OCw5MDYuODY0IDE2MDEuNzMxLDkwNy4xODkgMTYwMS45MzQsOTA3LjE4OUMxNjAxLjYwOSw5MDcuNzE4IDE2MDEuNDQ2LDkwOC4yMDcgMTYwMS40NDYsOTA4LjY1NEMxNjAxLjc3MSw5MDkuNDY4IDE2MDIuMDE2LDkwOS44NzUgMTYwMi4xNzgsOTA5Ljg3NUMxNjAxLjg1Myw5MTAuNDA0IDE2MDEuNjksOTEwLjg5MiAxNjAxLjY5LDkxMS4zNEwxNjAxLjY5LDkxMi44MDVDMTYwMS42OSw5MTIuOTY3IDE2MDEuNzcxLDkxMy4wNDkgMTYwMS45MzQsOTEzLjA0OUwxNjAxLjY5LDkxMy41MzdMMTYwMS42OSw5MTQuNzU4QzE2MDEuNjksOTE0LjkyMSAxNjAxLjc3MSw5MTUuMDAyIDE2MDEuOTM0LDkxNS4wMDJMMTYwMS42OSw5MTUuNDlDMTYwMS43NzEsOTE3LjI4MSAxNjAxLjkzNCw5MTguMTc2IDE2MDIuMTc4LDkxOC4xNzZMMTYwMS45MzQsOTE4LjY2NEwxNjAxLjkzNCw5MTkuODg1QzE2MDEuOTM0LDkyMC4wNDggMTYwMi4wMTYsOTIwLjEyOSAxNjAyLjE3OCw5MjAuMTI5QzE2MDEuODUzLDkyMC42NTggMTYwMS42OSw5MjEuMDY1IDE2MDEuNjksOTIxLjM1QzE2MDIuMDE2LDkyMS44NzkgMTYwMi4xNzgsOTIyLjM2NyAxNjAyLjE3OCw5MjIuODE0QzE2MDIuMTc4LDkyMy4xNCAxNjAxLjkzNCw5MjMuNzEgMTYwMS40NDYsOTI0LjUyM0MxNjAxLjY0OSw5MjUuNjYzIDE2MDEuODkzLDkyNi4yMzIgMTYwMi4xNzgsOTI2LjIzMkwxNjAxLjQ0Niw5MjguNDNDMTYwMS41NjgsOTI5LjA4MSAxNjAxLjczMSw5MjkuNDA2IDE2MDEuOTM0LDkyOS40MDZDMTYwMS45MzQsOTMwLjE3OSAxNjAwLjk1OCw5MzAuODMgMTU5OS4wMDQsOTMxLjM1OUwxNTk1LjU4Niw5MzAuNjI3QzE1OTQuMjg0LDkzMC43OSAxNTkzLjYzMyw5MzEuMDM0IDE1OTMuNjMzLDkzMS4zNTlDMTU5My4xMDQsOTMxLjAzNCAxNTkyLjYxNiw5MzAuODcxIDE1OTIuMTY5LDkzMC44NzFDMTU5Mi4wMDYsOTMwLjg3MSAxNTkxLjkyNCw5MzAuOTUyIDE1OTEuOTI0LDkzMS4xMTVMMTU5MC45NDgsOTMwLjYyN0MxNTg5Ljk3MSw5MzAuNzQ5IDE1ODkuNDgzLDkzMC45MTIgMTU4OS40ODMsOTMxLjExNUwxNTg4Ljk5NSw5MzAuODcxTDE1ODguNzUxLDkzMC44NzFDMTU4Ny45MzcsOTMwLjkxMiAxNTg3LjUzLDkzMS4wNzUgMTU4Ny41Myw5MzEuMzU5QzE1ODcuMDAxLDkzMS4wMzQgMTU4Ni41MTMsOTMwLjg3MSAxNTg2LjA2NSw5MzAuODcxQzE1ODUuOTAyLDkzMC44NzEgMTU4NS44MjEsOTMwLjk1MiAxNTg1LjgyMSw5MzEuMTE1QzE1ODUuMDA3LDkzMC43OSAxNTg0LjM1Niw5MzAuNjI3IDE1ODMuODY4LDkzMC42MjdMMTU4Mi44OTEsOTMxLjExNUwxNTgwLjY5NCw5MzAuODcxTDE1NzkuNDczLDkzMS4xMTVMMTU3OC4wMDgsOTMwLjg3MUMxNTc3LjUyLDkzMS4wMzQgMTU3Ny4yNzYsOTMxLjE5NyAxNTc3LjI3Niw5MzEuMzU5TDE1NzYuNzg4LDkzMS4xMTVMMTU3NC41OSw5MzEuMTE1QzE1NzQuNDI4LDkzMS4xMTUgMTU3NC4zNDYsOTMxLjE5NyAxNTc0LjM0Niw5MzEuMzU5QzE1NzMuODE3LDkzMS4wMzQgMTU3My4zMjksOTMwLjg3MSAxNTcyLjg4MSw5MzAuODcxTDE1NzIuNjM3LDkzMC44NzFDMTU3Mi40NzQsOTMwLjg3MSAxNTcyLjM5Myw5MzAuOTUyIDE1NzIuMzkzLDkzMS4xMTVMMTU3MS45MDUsOTMwLjg3MUMxNTcxLjM3Niw5MzAuODcxIDE1NzAuOTY5LDkzMC45NTIgMTU3MC42ODQsOTMxLjExNUwxNTY5LjIxOSw5MzAuODcxTDE1NjcuNzU0LDkzMC44NzFDMTU2Ny4zODgsOTMwLjg3MSAxNTY3LjA2Myw5MzAuOTUyIDE1NjYuNzc4LDkzMS4xMTVDMTU2Ni40OTMsOTMwLjk1MiAxNTY2LjE2OCw5MzAuODcxIDE1NjUuODAxLDkzMC44NzFMMTU2NC41ODEsOTMwLjg3MUMxNTY0LjQxOCw5MzAuODcxIDE1NjQuMzM2LDkzMC45NTIgMTU2NC4zMzYsOTMxLjExNUMxNTY0LjAxMSw5MzAuOTUyIDE1NjMuNzY3LDkzMC44NzEgMTU2My42MDQsOTMwLjg3MUMxNTYyLjcwOSw5MzAuODcxIDE1NjEuNTcsOTMwLjc5IDE1NjAuMTg2LDkzMC42MjdDMTU1OC4yMzMsOTMwLjc5IDE1NTcuMjU2LDkzMS4wMzQgMTU1Ny4yNTYsOTMxLjM1OUMxNTU2LjcyNyw5MzEuMDM0IDE1NTYuMjM5LDkzMC44NzEgMTU1NS43OTIsOTMwLjg3MUwxNTUzLjU5NCw5MzAuODcxQzE1NTMuNDMyLDkzMC44NzEgMTU1My4zNSw5MzAuOTUyIDE1NTMuMzUsOTMxLjExNUMxNTUzLjAyNSw5MzAuOTUyIDE1NTIuMjkyLDkzMC43OSAxNTUxLjE1Myw5MzAuNjI3QzE1NDkuNzI5LDkzMC43OSAxNTQ4LjUwOCw5MzAuODcxIDE1NDcuNDkxLDkzMC44NzFMMTU0Ni43NTgsOTMwLjg3MUMxNTQ2LjU5Niw5MzAuODcxIDE1NDYuNTE0LDkzMC45NTIgMTU0Ni41MTQsOTMxLjExNUMxNTQ2LjIyOSw5MzAuOTUyIDE1NDUuMjUzLDkzMC43OSAxNTQzLjU4NSw5MzAuNjI3QzE1NDIuNjA4LDkzMC44NzEgMTU0Mi4xMiw5MzEuMTE1IDE1NDIuMTIsOTMxLjM1OUwxNTQwLjQxMSw5MzEuMTE1TDE1MzcuOTY5LDkzMS4xMTVMMTUzNy40ODEsOTMxLjM1OUMxNTM3LjQ4MSw5MzEuMjM3IDE1MzcuMjM3LDkzMC45OTMgMTUzNi43NDksOTMwLjYyN0MxNTM2LjM0Miw5MzAuODcxIDE1MzUuNDQ3LDkzMS4xMTUgMTUzNC4wNjMsOTMxLjM1OUwxNTMyLjg0Miw5MzAuNjI3TDE1MzIuNTk4LDkzMC42MjdDMTUzMS45NDcsOTMwLjk1MiAxNTMxLjYyMiw5MzEuMTk3IDE1MzEuNjIyLDkzMS4zNTlDMTUzMS4wOTMsOTMxLjAzNCAxNTMwLjYwNCw5MzAuODcxIDE1MzAuMTU3LDkzMC44NzFMMTUzMC4xNTcsOTMxLjExNUwxNTI5LjY2OSw5MzAuODcxTDE1MjguOTM2LDkzMC44NzFMMTUyOC40NDgsOTMxLjExNUMxNTI3Ljk2LDkzMC4zODMgMTUyNy43MTUsOTI5LjgxMyAxNTI3LjcxNSw5MjkuNDA2QzE1MjcuODc4LDkyNy4zNzIgMTUyNy45Niw5MjYuMTUxIDE1MjcuOTYsOTI1Ljc0NEMxNTI3Ljk2LDkyNC45MyAxNTI3Ljc5Nyw5MjQuNTIzIDE1MjcuNDcxLDkyNC41MjNDMTUyNy43OTcsOTIzLjg3MiAxNTI3Ljk2LDkyMy4zMDMgMTUyNy45Niw5MjIuODE0TDE1MjcuNzE1LDkyMi44MTRMMTUyNy45Niw5MjIuMzI2QzE1MjcuOTYsOTIxLjc1NiAxNTI3Ljg3OCw5MjEuMDI0IDE1MjcuNzE1LDkyMC4xMjlMMTUyNy45Niw5MTguNDJDMTUyNy43OTcsOTE2Ljg3NCAxNTI3LjcxNSw5MTUuMzI3IDE1MjcuNzE1LDkxMy43ODFMMTUyNy43MTUsOTEzLjUzN0MxNTI3LjcxNSw5MTMuMzc0IDE1MjcuNjM0LDkxMy4yOTMgMTUyNy40NzEsOTEzLjI5M0MxNTI3Ljc5Nyw5MTIuNzY0IDE1MjcuOTYsOTEyLjM1NyAxNTI3Ljk2LDkxMi4wNzJDMTUyNy42MzQsOTExLjU0MyAxNTI3LjQ3MSw5MTEuMTM2IDE1MjcuNDcxLDkxMC44NTJMMTUyNy43MTUsOTA3LjQzNEwxNTI3LjQ3MSw5MDcuNDM0QzE1MjcuNzk3LDkwNi45MDUgMTUyNy45Niw5MDYuNDE2IDE1MjcuOTYsOTA1Ljk2OUwxNTI3Ljk2LDkwMy43NzFDMTUyNy45Niw5MDIuOTU4IDE1MjcuNzk3LDkwMi41NTEgMTUyNy40NzEsOTAyLjU1MUwxNTI3LjcxNSw5MDIuMDYyQzE1MjcuNzE1LDkwMS40OTMgMTUyNy42MzQsOTAwLjc2IDE1MjcuNDcxLDg5OS44NjVDMTUyNy45Niw4OTkuMDExIDE1MjguMjA0LDg5OC4xOTcgMTUyOC4yMDQsODk3LjQyNEMxNTI4LjIwNCw4OTcuMjYxIDE1MjguMTIyLDg5Ny4xOCAxNTI3Ljk2LDg5Ny4xOEwxNTI4LjIwNCw4OTYuNjkxTDE1MjguMjA0LDg5NS45NTlDMTUyNy44NzgsODk1LjMwOCAxNTI3LjYzNCw4OTQuOTgyIDE1MjcuNDcxLDg5NC45ODJMMTUyNy43MTUsODk0LjQ5NEwxNTI3LjcxNSw4OTMuNzYyQzE1MjcuNzE1LDg5My41OTkgMTUyNy42MzQsODkzLjUxOCAxNTI3LjQ3MSw4OTMuNTE4QzE1MjcuOTYsODkyLjQ2IDE1MjguMjA0LDg5MS43MjcgMTUyOC4yMDQsODkxLjMyTDE1MjguMjA0LDg5MS4wNzZDMTUyNy44NzgsODkwLjQyNSAxNTI3LjYzNCw4OTAuMSAxNTI3LjQ3MSw4OTAuMUMxNTI3Ljc5Nyw4ODkuNTcxIDE1MjcuOTYsODg5LjA4MiAxNTI3Ljk2LDg4OC42MzVMMTUyNy45Niw4ODcuNjU4QzE1MjcuOTYsODg3LjA4OSAxNTI3Ljg3OCw4ODYuMzU2IDE1MjcuNzE1LDg4NS40NjFDMTUyNy44NzgsODg1LjIxNyAxNTI3Ljk2LDg4NC43MjggMTUyNy45Niw4ODMuOTk2TDE1MjcuNzE1LDg4My45OTZMMTUyNy45Niw4ODMuNTA4TDE1MjcuOTYsODgzLjI2NEMxNTI3Ljk2LDg4Mi4xMjQgMTUyNy43OTcsODgxLjU1NSAxNTI3LjQ3MSw4ODEuNTU1QzE1MjcuNzk3LDg4MC43NDEgMTUyOC4wNDEsODgwLjMzNCAxNTI4LjIwNCw4ODAuMzM0TDE1MjcuOTYsODc5Ljg0NkwxNTI3Ljk2LDg3OC4xMzdDMTUyNy45Niw4NzcuOTc0IDE1MjcuNzk3LDg3Ny4zMjMgMTUyNy40NzEsODc2LjE4NEMxNTI3LjU5Myw4NzUuMjA3IDE1MjcuODM3LDg3NC43MTkgMTUyOC4yMDQsODc0LjcxOUMxNTI3Ljg3OCw4NzMuOTA1IDE1MjcuNjM0LDg3My40OTggMTUyNy40NzEsODczLjQ5OEMxNTI3Ljc5Nyw4NzIuNjQ0IDE1MjcuOTYsODcxLjk5MiAxNTI3Ljk2LDg3MS41NDVDMTUyNy43OTcsODcxLjA1NyAxNTI3LjYzNCw4NzAuODEyIDE1MjcuNDcxLDg3MC44MTJDMTUyNy43OTcsODcwLjI4NCAxNTI3Ljk2LDg2OS44NzcgMTUyNy45Niw4NjkuNTkyTDE1MjcuNzE1LDg2OC42MTVMMTUyNy45Niw4NjguMTI3TDE1MjcuNDcxLDg2Ni45MDZDMTUyNy41OTMsODY2LjI1NSAxNTI3Ljc1Niw4NjUuOTMgMTUyNy45Niw4NjUuOTNMMTUyNy43MTUsODY0Ljk1M0wxNTI3Ljk2LDg2Mi41MTJDMTUyNy43OTcsODYyLjAyMyAxNTI3LjYzNCw4NjEuNzc5IDE1MjcuNDcxLDg2MS43NzlMMTUyNy43MTUsODU4Ljg1TDE1MjcuNzE1LDg1NS42NzZDMTUyNy43MTUsODU1LjEwNiAxNTI3Ljc5Nyw4NTQuMzc0IDE1MjcuOTYsODUzLjQ3OEMxNTI3LjgzNyw4NTIuODI3IDE1MjcuNjc1LDg1Mi41MDIgMTUyNy40NzEsODUyLjUwMkwxNTI3Ljk2LDg1MS41MjVDMTUyNy42MzQsODUwLjk5NiAxNTI3LjQ3MSw4NTAuNTA4IDE1MjcuNDcxLDg1MC4wNjFMMTUyNy40NzEsODQ5LjgxNkwxNTI3Ljk2LDg0OC4xMDdMMTUyNy40NzEsODQ3LjEzMUMxNTI3LjcxNSw4NDcuMTMxIDE1MjguMjA0LDg0Ni4zOTggMTUyOC45MzYsODQ0LjkzNEwxNTI5LjQyNCw4NDQuOTM0TDE1MzAuNjQ1LDg0NS4xNzhDMTUzMS4yOTYsODQ1LjA1NiAxNTMxLjYyMiw4NDQuODkzIDE1MzEuNjIyLDg0NC42ODlaTTE1NDUuMDQ5LDg1MS4wMzdMMTU0MS4zODcsODUxLjAzN0MxNTM5LjYzOCw4NTEuMDM3IDE1MzcuOTI5LDg1Mi44MjcgMTUzNi4yNiw4NTYuNDA4TDE1MzYuMjYsODU3LjE0MUMxNTM2LjI2LDg1Ny42NyAxNTM2LjQyMyw4NTguODA5IDE1MzYuNzQ5LDg2MC41NTlDMTUzNi40MjMsODYxLjA4OCAxNTM2LjI2LDg2MS41NzYgMTUzNi4yNiw4NjIuMDIzQzE1MzYuMjYsODYyLjQ3MSAxNTM2LjQyMyw4NjIuOTU5IDE1MzYuNzQ5LDg2My40ODhDMTUzNi43NDksODYzLjg5NSAxNTM2LjUwNCw4NjQuNDY1IDE1MzYuMDE2LDg2NS4xOTdMMTUzNi4wMTYsODY1LjY4NkMxNTM2LjUwNCw4NjcuMTUgMTUzNi43NDksODY3Ljk2NCAxNTM2Ljc0OSw4NjguMTI3TDE1MzYuNzQ5LDg2OC42MTVDMTUzNi4yNiw4NzAuMTYxIDE1MzYuMDE2LDg3MS4xMzggMTUzNi4wMTYsODcxLjU0NUwxNTM2LjAxNiw4NzMuMDFDMTUzNi4wMTYsODczLjI1NCAxNTM2LjI2LDg3My40OTggMTUzNi43NDksODczLjc0MkMxNTM2LjU4Niw4NzQuMDI3IDE1MzYuMzQyLDg3NS42NTUgMTUzNi4wMTYsODc4LjYyNUMxNTM2LjM0Miw4NzguNjY2IDE1MzYuNTA0LDg3OC44MjggMTUzNi41MDQsODc5LjExM0MxNTM2LjM0Miw4ODAuMDA4IDE1MzYuMjYsODgwLjc0MSAxNTM2LjI2LDg4MS4zMTFDMTUzNi43NDksODgxLjQ3MyAxNTM2Ljk5Myw4ODEuOTYyIDE1MzYuOTkzLDg4Mi43NzVMMTUzNi45OTMsODgzLjAyQzE1MzYuMzQyLDg4My4xMDEgMTUzNi4wMTYsODgzLjM0NSAxNTM2LjAxNiw4ODMuNzUyTDE1MzYuMDE2LDg4NS45NDlMMTUzNi41MDQsODg2LjY4MkwxNTM2LjI2LDg4OC4xNDZMMTUzNi43NDksODg4Ljg3OUwxNTM2Ljc0OSw4ODkuMzY3QzE1MzYuMjYsODg5LjM2NyAxNTM2LjAxNiw4ODkuNTMgMTUzNi4wMTYsODg5Ljg1NUwxNTM2LjAxNiw4OTAuMzQ0TDE1MzYuNzQ5LDg5MS4zMkwxNTM2LjI2LDg5MS41NjRDMTUzNi40MjMsODkzLjE5MiAxNTM2LjUwNCw4OTQuNDEzIDE1MzYuNTA0LDg5NS4yMjdMMTUzNi41MDQsODk1LjcxNUwxNTM2LjAxNiw4OTYuNDQ3TDE1MzYuMDE2LDg5Ny45MTJDMTUzNi4wMTYsODk4LjE1NiAxNTM2LjI2LDg5OC40IDE1MzYuNzQ5LDg5OC42NDVMMTUzNi41MDQsODk5Ljg2NUwxNTM2LjUwNCw5MDEuNTc0TDE1MzYuNzQ5LDkwNC41MDRDMTUzNi40MjMsOTA0LjU0NSAxNTM2LjI2LDkwNC43MDcgMTUzNi4yNiw5MDQuOTkyTDE1MzYuMjYsOTA1LjcyNUMxNTM2LjU4Niw5MDYuMzc2IDE1MzYuODMsOTA2LjcwMSAxNTM2Ljk5Myw5MDYuNzAxTDE1MzYuMjYsOTA3LjkyMkMxNTM2LjI2LDkwOC4zNjkgMTUzNi40MjMsOTA4Ljg1OCAxNTM2Ljc0OSw5MDkuMzg3QzE1MzYuNDIzLDkwOS40MjcgMTUzNi4yNiw5MDkuNTkgMTUzNi4yNiw5MDkuODc1TDE1MzYuMjYsOTEwLjExOUMxNTM2LjMwMSw5MTAuOTMzIDE1MzYuNDY0LDkxMS4zNCAxNTM2Ljc0OSw5MTEuMzRDMTUzNi40MjMsOTExLjg2OSAxNTM2LjI2LDkxMi4zNTcgMTUzNi4yNiw5MTIuODA1TDE1MzYuMjYsOTEzLjA0OUMxNTM2LjI2LDkxMy4yOTMgMTUzNi41ODYsOTEzLjYxOCAxNTM3LjIzNyw5MTQuMDI1TDE1MzYuMjYsOTE2LjcxMUwxNTM2LjI2LDkxNy4xOTlDMTUzNi43MDgsOTIxLjQzMSAxNTM3LjUyMiw5MjMuNTQ3IDE1MzguNzAyLDkyMy41NDdDMTUzOC45ODcsOTIzLjU0NyAxNTM5LjQ3NSw5MjQuMTE3IDE1NDAuMTY3LDkyNS4yNTZMMTU0Mi4zNjQsOTI1LjAxMkwxNTQzLjU4NSw5MjUuNzQ0TDE1NDUuNzgyLDkyNS43NDRDMTU0Ni45NjIsOTI1Ljc0NCAxNTQ4Ljc1Miw5MjQuNjA1IDE1NTEuMTUzLDkyMi4zMjZDMTU1MS45NjcsOTIwLjUzNiAxNTUyLjM3NCw5MTkuMzk2IDE1NTIuMzc0LDkxOC45MDhMMTU1Mi4zNzQsOTE2LjQ2N0MxNTUyLjM3NCw5MTYuMzA0IDE1NTIuMjkyLDkxNi4yMjMgMTU1Mi4xMjksOTE2LjIyM0MxNTUyLjQ1NSw5MTUuNjk0IDE1NTIuNjE4LDkxNS4yODcgMTU1Mi42MTgsOTE1LjAwMkMxNTUyLjI5Miw5MTQuNDczIDE1NTIuMTI5LDkxNC4wNjYgMTU1Mi4xMjksOTEzLjc4MUwxNTUyLjM3NCw5MTEuMzRMMTU1Mi4xMjksOTA5LjYzMUMxNTUyLjI5Miw5MDguNjE0IDE1NTIuMzc0LDkwNy40NzQgMTU1Mi4zNzQsOTA2LjIxM0wxNTUyLjM3NCw5MDUuNzI1QzE1NTIuMzc0LDkwNS41NjIgMTU1Mi4yOTIsOTA1LjQ4IDE1NTIuMTI5LDkwNS40OEwxNTUyLjM3NCw5MDQuOTkyQzE1NTIuMzc0LDkwNC40MjMgMTU1Mi4yOTIsOTAzLjY5IDE1NTIuMTI5LDkwMi43OTVDMTU1Mi40NTUsOTAyLjI2NiAxNTUyLjYxOCw5MDEuNzc4IDE1NTIuNjE4LDkwMS4zM0wxNTUyLjYxOCw4OTkuMTMzQzE1NTIuNjE4LDg5OC4zMTkgMTU1Mi40NTUsODk3LjkxMiAxNTUyLjEyOSw4OTcuOTEyTDE1NTIuMzc0LDg5Ny40MjRMMTU1Mi4zNzQsODk2LjY5MUMxNTUyLjM3NCw4OTYuNTI5IDE1NTIuMjkyLDg5Ni40NDcgMTU1Mi4xMjksODk2LjQ0N0MxNTUyLjYxOCw4OTQuOTAxIDE1NTIuODYyLDg5NC4wMDYgMTU1Mi44NjIsODkzLjc2MkMxNTUyLjc0LDg5My43NjIgMTU1Mi40OTYsODkzLjUxOCAxNTUyLjEyOSw4OTMuMDI5QzE1NTIuNDU1LDg5Mi41IDE1NTIuNjE4LDg5Mi4wMTIgMTU1Mi42MTgsODkxLjU2NEwxNTUyLjYxOCw4OTAuNTg4QzE1NTIuNjE4LDg5MC4wMTggMTU1Mi41MzYsODg5LjI4NiAxNTUyLjM3NCw4ODguMzkxQzE1NTIuNTM2LDg4OC4xNDYgMTU1Mi42MTgsODg3LjY1OCAxNTUyLjYxOCw4ODYuOTI2TDE1NTIuMzc0LDg4Ni45MjZMMTU1Mi42MTgsODg2LjQzN0wxNTUyLjYxOCw4ODYuMTkzQzE1NTIuNjE4LDg4NS4wNTQgMTU1Mi40NTUsODg0LjQ4NCAxNTUyLjEyOSw4ODQuNDg0QzE1NTIuNDU1LDg4My42NzEgMTU1Mi42OTksODgzLjI2NCAxNTUyLjg2Miw4ODMuMjY0TDE1NTEuODg1LDg3Ny40MDRDMTU1Mi4zNzQsODc1Ljg5OSAxNTUyLjYxOCw4NzQuOTIyIDE1NTIuNjE4LDg3NC40NzVMMTU1Mi4xMjksODczLjQ5OEMxNTUyLjI5Miw4NzIuNjAzIDE1NTIuMzc0LDg3MS44NyAxNTUyLjM3NCw4NzEuMzAxQzE1NTIuMzc0LDg3MC43NzIgMTU1Mi4yOTIsODcwLjM2NSAxNTUyLjEyOSw4NzAuMDhMMTU1Mi42MTgsODY1LjQ0MUMxNTUyLjQ1NSw4NjQuOTUzIDE1NTIuMjkyLDg2NC43MDkgMTU1Mi4xMjksODY0LjcwOUwxNTUyLjM3NCw4NjEuNzc5TDE1NTIuMzc0LDg1OC42MDVDMTU1Mi4zNzQsODU4LjAzNiAxNTUyLjQ1NSw4NTcuMzAzIDE1NTIuNjE4LDg1Ni40MDhDMTU1Mi40OTYsODU1Ljc1NyAxNTUyLjMzMyw4NTUuNDMyIDE1NTIuMTI5LDg1NS40MzJMMTU1Mi42MTgsODU0LjQ1NUMxNTUyLjI5Miw4NTMuOTI2IDE1NTIuMTI5LDg1My40MzggMTU1Mi4xMjksODUyLjk5TDE1NTIuMTI5LDg1Mi43NDZDMTU1Mi4xMjksODUyLjU4MyAxNTUyLjI5Miw4NTEuOTMyIDE1NTIuNjE4LDg1MC43OTNMMTU1Mi4xMjksODUwLjU0OUMxNTUxLjc2Myw4NTAuNTQ5IDE1NTEuNDM4LDg1MC42MyAxNTUxLjE1Myw4NTAuNzkzQzE1NTAuMjU4LDg1MC42MyAxNTQ5LjUyNSw4NTAuNTQ5IDE1NDguOTU2LDg1MC41NDlMMTU0OC40NjcsODUwLjU0OUMxNTQ4LjEwMSw4NTAuNTQ5IDE1NDcuNzc2LDg1MC42MyAxNTQ3LjQ5MSw4NTAuNzkzQzE1NDYuOTYyLDg1MC40NjcgMTU0Ni40NzQsODUwLjMwNSAxNTQ2LjAyNiw4NTAuMzA1TDE1NDUuMDQ5LDg1MS4wMzdaTTE1NTguNzIxLDg1Mi4wMTRDMTU1OC43NjIsODUzLjE1MyAxNTU4LjkyNSw4NTMuNzIzIDE1NTkuMjEsODUzLjcyM0MxNTU4Ljg4NCw4NTQuMjExIDE1NTguNzIxLDg1NC43ODEgMTU1OC43MjEsODU1LjQzMkMxNTU4Ljc2Miw4NTYuNzM0IDE1NTguOTI1LDg1Ny4zODUgMTU1OS4yMSw4NTcuMzg1TDE1NTguOTY1LDg1Ny44NzNMMTU1OC45NjUsODU4LjYwNUMxNTU4Ljk2NSw4NTguNzY4IDE1NTkuMDQ3LDg1OC44NSAxNTU5LjIxLDg1OC44NUwxNTU4LjcyMSw4NjAuNTU5QzE1NTkuMjEsODYxLjM3MiAxNTU5LjQ1NCw4NjIuMTg2IDE1NTkuNDU0LDg2M0wxNTU5LjQ1NCw4NjMuNzMyTDE1NjEuNDA3LDg2My43MzJDMTU2Mi41ODcsODY0LjA1OCAxNTYzLjIzOCw4NjQuMjIxIDE1NjMuMzYsODY0LjIyMUwxNTYzLjg0OCw4NjQuMjIxTDE1NjUuNTU3LDg2My43MzJDMTU2NS41OTgsODY0LjA1OCAxNTY1Ljc2MSw4NjQuMjIxIDE1NjYuMDQ1LDg2NC4yMjFMMTU2Ni41MzQsODY0LjIyMUMxNTY2LjksODY0LjIyMSAxNTY3LjIyNSw4NjQuMTM5IDE1NjcuNTEsODYzLjk3N0MxNTcxLjQ1Nyw4NjUuNDAxIDE1NzMuODk5LDg2Ny4wMjggMTU3NC44MzUsODY4Ljg1OUwxNTc1LjgxMSw4NzMuMDFDMTU3NS42MDgsODc1LjQ1MSAxNTc1LjAzOCw4NzYuNjcyIDE1NzQuMTAyLDg3Ni42NzJDMTU3My43NzcsODc2LjcxMyAxNTczLjYxNCw4NzYuODc1IDE1NzMuNjE0LDg3Ny4xNkwxNTczLjYxNCw4NzguNjI1QzE1NzEuNzAxLDg3OS45MjcgMTU3MC4xNTUsODgwLjU3OCAxNTY4Ljk3NSw4ODAuNTc4QzE1NjguOTc1LDg4MC45MDQgMTU2OC44MTIsODgxLjA2NiAxNTY4LjQ4Nyw4ODEuMDY2QzE1NjUuNzIsODgxLjEwNyAxNTY0LjMzNiw4ODEuMjcgMTU2NC4zMzYsODgxLjU1NUwxNTYzLjg0OCw4ODEuMzExTDE1NjMuMTE2LDg4MS4zMTFMMTU2MS44OTUsODgyLjA0M0MxNTYxLjI0NCw4ODEuODggMTU2MC42NzQsODgxLjYzNiAxNTYwLjE4Niw4ODEuMzExTDE1NTkuNDU0LDg4MS4zMTFDMTU1OC45NjUsODgzLjUwOCAxNTU4LjcyMSw4ODQuNjQ3IDE1NTguNzIxLDg4NC43MjhMMTU1OC45NjUsODg0LjcyOEwxNTU4LjcyMSw4ODUuMjE3TDE1NTguNzIxLDg4NS43MDVDMTU1OC43NjIsODg2LjY0MSAxNTU5LjAwNiw4ODcuNTM2IDE1NTkuNDU0LDg4OC4zOTFDMTU1OS4xMjgsODg5LjA0MiAxNTU4Ljk2NSw4ODkuOTM3IDE1NTguOTY1LDg5MS4wNzZMMTU1OC45NjUsODkzLjAyOUMxNTU4Ljk2NSw4OTMuMTkyIDE1NTkuMDQ3LDg5My4yNzMgMTU1OS4yMSw4OTMuMjczTDE1NTguOTY1LDg5My43NjJMMTU1OC45NjUsODk0LjczOEMxNTU5LjQxMyw4OTQuNzM4IDE1NTkuOTAxLDg5NC41NzUgMTU2MC40Myw4OTQuMjVDMTU2MC45NTksODk0LjU3NSAxNTYxLjQ0Nyw4OTQuNzM4IDE1NjEuODk1LDg5NC43MzhMMTU2My42MDQsODk0LjczOEMxNTY0LjE3NCw4OTQuNzM4IDE1NjQuOTA2LDg5NC42NTcgMTU2NS44MDEsODk0LjQ5NEMxNTY2LjA4Niw4OTQuNjU3IDE1NjYuNDkzLDg5NC43MzggMTU2Ny4wMjIsODk0LjczOEMxNTY3LjAyMiw4OTQuNDk0IDE1NjcuMzQ4LDg5NC4yNSAxNTY3Ljk5OSw4OTQuMDA2TDE1NzIuMTQ5LDg5NC40OTRMMTU3Mi44ODEsODkzLjI3M0MxNTczLjQxLDg5My41OTkgMTU3My44OTksODkzLjc2MiAxNTc0LjM0Niw4OTMuNzYyTDE1NzQuNTksODkzLjc2MkMxNTc1Ljk3NCw4OTIuODY3IDE1NzcuNDM5LDg5Mi4yOTcgMTU3OC45ODUsODkyLjA1M0MxNTc4Ljk4NSw4OTEuNDgzIDE1NzkuNDczLDg5MC45OTUgMTU4MC40NSw4OTAuNTg4QzE1ODAuNDUsODg5LjY1MiAxNTgxLjgzMyw4ODkuMDgyIDE1ODQuNiw4ODguODc5QzE1ODQuNiw4ODcuMTcgMTU4NS43MzksODg2LjAzMSAxNTg4LjAxOCw4ODUuNDYxQzE1ODguMTgxLDg4NS40NjEgMTU4OC4yNjIsODg1LjI5OCAxNTg4LjI2Miw4ODQuOTczTDE1ODguMDE4LDg4My43NTJDMTU4OS42NDYsODgyLjM2OCAxNTkwLjQ2LDg4MC44MjIgMTU5MC40Niw4NzkuMTEzQzE1OTEuMTExLDg3OS4xMTMgMTU5MS40MzYsODc4Ljg2OSAxNTkxLjQzNiw4NzguMzgxTDE1OTEuNDM2LDg3OC4xMzdDMTU5MS40MzYsODc3LjMyMyAxNTkxLjI3Myw4NzYuOTE2IDE1OTAuOTQ4LDg3Ni45MTZDMTU5MS4yNzMsODc2LjMwNiAxNTkxLjQzNiw4NzUuNjU1IDE1OTEuNDM2LDg3NC45NjNMMTU5MS40MzYsODcxLjU0NUMxNTkxLjkyNCw4NzAuOTM1IDE1OTIuMTY5LDg3MC4zNjUgMTU5Mi4xNjksODY5LjgzNkwxNTkyLjE2OSw4NjkuNTkyQzE1OTAuOTA3LDg2OC4yNDkgMTU5MC4wOTMsODY2LjA1MiAxNTg5LjcyNyw4NjNMMTU4NS4zMzMsODU4LjM2MUMxNTg1LjEyOSw4NTcuNTQ4IDE1ODQuODg1LDg1Ny4xNDEgMTU4NC42LDg1Ny4xNDFMMTU4NC4zNTYsODU3LjE0MUwxNTgzLjEzNSw4NTcuMzg1QzE1ODAuNDksODU0LjYxOCAxNTc4LjUzNyw4NTMuMjM0IDE1NzcuMjc2LDg1My4yMzRDMTU3Ny4yNzYsODUzLjAzMSAxNTc2LjIxOCw4NTIuNzA1IDE1NzQuMTAyLDg1Mi4yNThDMTU3Mi4zNTIsODUxLjQ0NCAxNTcwLjMxOCw4NTAuOTU2IDE1NjcuOTk5LDg1MC43OTNDMTU2Ny45OTksODUwLjkxNSAxNTY3Ljc1NCw4NTEuMTU5IDE1NjcuMjY2LDg1MS41MjVDMTU2Ni42MTUsODUxLjI4MSAxNTY2LjI5LDg1MS4wMzcgMTU2Ni4yOSw4NTAuNzkzQzE1NjYuMDg2LDg1MC43OTMgMTU2NS4yNzIsODUwLjg3NCAxNTYzLjg0OCw4NTEuMDM3QzE1NjMuNjA0LDg1MS4wMzcgMTU2Mi42MjcsODUwLjk1NiAxNTYwLjkxOSw4NTAuNzkzQzE1NTkuNDk0LDg1MS4yNDEgMTU1OC43NjIsODUxLjY0NyAxNTU4LjcyMSw4NTIuMDE0WiIgc3R5bGU9ImZpbGw6cmdiKDEyOCwxMjgsMTI4KTtmaWxsLXJ1bGU6bm9uemVybzsiLz4KICAgICAgICAgICAgPHBhdGggZD0iTTE2MDMuNjQzLDg0NC42ODlDMTYwNC40MTYsODQ1LjAxNSAxNjA1LjM5Myw4NDUuMTc4IDE2MDYuNTczLDg0NS4xNzhDMTYwNi43NzYsODQ1LjE3OCAxNjA3LjU5LDg0NS4wOTYgMTYwOS4wMTQsODQ0LjkzNEMxNjA5LjY2NSw4NDUuMDU2IDE2MDkuOTkxLDg0NS4yMTggMTYwOS45OTEsODQ1LjQyMkMxNjExLjEzLDg0NS4yNTkgMTYxMS44NjMsODQ1LjA5NiAxNjEyLjE4OCw4NDQuOTM0TDE2MTMuODk3LDg0NS4xNzhDMTYxNC4zMDQsODQ1LjE3OCAxNjE0Ljk1NSw4NDUuMDk2IDE2MTUuODUsODQ0LjkzNEMxNjE2LjcwNSw4NDUuMDk2IDE2MTcuNTE4LDg0NS4xNzggMTYxOC4yOTIsODQ1LjE3OEMxNjE5LjU5NCw4NDUuMTc4IDE2MjAuMjQ1LDg0NS4wMTUgMTYyMC4yNDUsODQ0LjY4OUMxNjIwLjg1NSw4NDUuMDE1IDE2MjEuNTg3LDg0NS4xNzggMTYyMi40NDIsODQ1LjE3OEwxNjIyLjkzLDg0NC45MzRMMTYyMy40MTksODQ1LjE3OEMxNjI0LjA3LDg0NS4wNTYgMTYyNC4zOTUsODQ0Ljg5MyAxNjI0LjM5NSw4NDQuNjg5TDE2MjUuNjE2LDg0NC45MzRMMTYyNi41OTIsODQ0LjkzNEMxNjI3LjQwNiw4NDQuOTM0IDE2MjguNjI3LDg0NS4wMTUgMTYzMC4yNTQsODQ1LjE3OEwxNjMwLjI1NCw4NDQuOTM0TDE2MzAuNzQzLDg0NS4xNzhDMTYzMS41NTcsODQ1LjE3OCAxNjMxLjk2Myw4NDUuMDE1IDE2MzEuOTYzLDg0NC42ODlDMTYzMi45NCw4NDUuMDE1IDE2MzQuMTYxLDg0NS4xNzggMTYzNS42MjYsODQ1LjE3OEMxNjM2LjExNCw4NDUuMDE1IDE2MzYuMzU4LDg0NC44NTIgMTYzNi4zNTgsODQ0LjY4OUMxNjM2Ljg4Nyw4NDUuMDE1IDE2MzcuMzc1LDg0NS4xNzggMTYzNy44MjMsODQ1LjE3OEwxNjM4LjA2Nyw4NDUuMTc4TDE2MzkuNTMyLDg0NC45MzRDMTYzOS44MTcsODQ1LjA5NiAxNjQwLjIyNCw4NDUuMTc4IDE2NDAuNzUyLDg0NS4xNzhMMTY0MS43MjksODQ0LjY4OUMxNjQzLjExMyw4NDQuODUyIDE2NDQuMjUyLDg0NC45MzQgMTY0NS4xNDcsODQ0LjkzNEMxNjQ1LjMxLDg0NC45MzQgMTY0NS4zOTEsODQ0Ljg1MiAxNjQ1LjM5MSw4NDQuNjg5QzE2NDYuMDQyLDg0NS4wMTUgMTY0Ni45MzcsODQ1LjE3OCAxNjQ4LjA3Nyw4NDUuMTc4TDE2NDkuMDUzLDg0NS4xNzhDMTY0OS4yMTYsODQ1LjE3OCAxNjQ5LjI5Nyw4NDUuMDk2IDE2NDkuMjk3LDg0NC45MzRMMTY0OS43ODYsODQ1LjE3OEwxNjUxLjk4Myw4NDUuMTc4QzE2NTIuNzk3LDg0NS4xNzggMTY1My4yMDQsODQ1LjAxNSAxNjUzLjIwNCw4NDQuNjg5TDE2NTQuMTgsODQ1LjE3OEMxNjU1LjQ4Miw4NDUuMDU2IDE2NTYuMTMzLDg0NC44OTMgMTY1Ni4xMzMsODQ0LjY4OUMxNjU2Ljg2Niw4NDUuMDE1IDE2NTcuNjgsODQ1LjE3OCAxNjU4LjU3NSw4NDUuMTc4TDE2NTguNTc1LDg0NC45MzRMMTY1OS4wNjMsODQ1LjE3OEwxNjU5Ljc5NSw4NDUuMTc4QzE2NTkuOTU4LDg0NS4xNzggMTY2MC4wNCw4NDUuMDk2IDE2NjAuMDQsODQ0LjkzNEwxNjYwLjUyOCw4NDUuMTc4TDE2NjEuNzQ5LDg0NS4xNzhDMTY2Mi41NjIsODQ1LjE3OCAxNjYyLjk2OSw4NDUuMDE1IDE2NjIuOTY5LDg0NC42ODlDMTY2My40OTgsODQ1LjAxNSAxNjYzLjk4Nyw4NDUuMTc4IDE2NjQuNDM0LDg0NS4xNzhMMTY2NS4xNjcsODQ1LjE3OEMxNjY1Ljk4LDg0NS4xNzggMTY2Ni4zODcsODQ1LjAxNSAxNjY2LjM4Nyw4NDQuNjg5QzE2NjguNTAzLDg0NS4wNTYgMTY2OS41NjEsODQ1LjMgMTY2OS41NjEsODQ1LjQyMkMxNjcwLjM3NSw4NDUuMDk2IDE2NzAuNzgyLDg0NC44NTIgMTY3MC43ODIsODQ0LjY4OUwxNjcxLjI3LDg0NC45MzRMMTY3Mi4wMDIsODQ0LjkzNEMxNjcyLjE2NSw4NDQuOTM0IDE2NzIuMjQ3LDg0NC44NTIgMTY3Mi4yNDcsODQ0LjY4OUMxNjcyLjY1NCw4NDQuNjg5IDE2NzMuMzA1LDg0NS4zNCAxNjc0LjIsODQ2LjY0M0MxNjczLjg3NCw4NDcuMTcyIDE2NzMuNzExLDg0Ny41NzggMTY3My43MTEsODQ3Ljg2M0MxNjczLjg3NCw4NDguMzUyIDE2NzQuMDM3LDg0OC41OTYgMTY3NC4yLDg0OC41OTZDMTY3My43MTEsODQ5LjQwOSAxNjczLjQ2Nyw4NTAuMDYxIDE2NzMuNDY3LDg1MC41NDlDMTY3My41MDgsODUxLjIgMTY3My42NzEsODUxLjUyNSAxNjczLjk1Niw4NTEuNTI1QzE2NzMuNjMsODUyLjA1NCAxNjczLjQ2Nyw4NTIuNTQzIDE2NzMuNDY3LDg1Mi45OUMxNjczLjQ2Nyw4NTMuODA0IDE2NzMuNjMsODU0LjIxMSAxNjczLjk1Niw4NTQuMjExQzE2NzMuNjMsODU0LjY5OSAxNjczLjQ2Nyw4NTUuMjY5IDE2NzMuNDY3LDg1NS45MkMxNjczLjUwOCw4NTcuMjIyIDE2NzMuNjcxLDg1Ny44NzMgMTY3My45NTYsODU3Ljg3M0wxNjczLjcxMSw4NTguMzYxTDE2NzMuNzExLDg1OS4wOTRDMTY3My43MTEsODU5LjI1NiAxNjczLjc5Myw4NTkuMzM4IDE2NzMuOTU2LDg1OS4zMzhMMTY3My40NjcsODYxLjA0N0MxNjczLjk1Niw4NjEuODYxIDE2NzQuMiw4NjIuNjc0IDE2NzQuMiw4NjMuNDg4QzE2NzQuMiw4NjMuOTc3IDE2NzMuOTU2LDg2NS4xMTYgMTY3My40NjcsODY2LjkwNkwxNjczLjQ2Nyw4NjcuMTVDMTY3My40NjcsODY3LjMxMyAxNjczLjU0OSw4NjcuMzk1IDE2NzMuNzExLDg2Ny4zOTVDMTY3My41NDksODY3LjcyIDE2NzMuNDY3LDg2Ny45NjQgMTY3My40NjcsODY4LjEyN0MxNjczLjgzNCw4NjkuOTE3IDE2NzQuMDc4LDg3MC44MTIgMTY3NC4yLDg3MC44MTJMMTY3My40NjcsODcyLjAzM0MxNjczLjcxMSw4NzMuOTg2IDE2NzMuOTU2LDg3NC45NjMgMTY3NC4yLDg3NC45NjNDMTY3My44NzQsODc1Ljc3NyAxNjczLjcxMSw4NzYuNDI4IDE2NzMuNzExLDg3Ni45MTZDMTY3My43MTEsODc2Ljk5NyAxNjczLjg3NCw4NzcuODkzIDE2NzQuMiw4NzkuNjAyQzE2NzMuODc0LDg4MC4xMzEgMTY3My43MTEsODgwLjUzNyAxNjczLjcxMSw4ODAuODIyQzE2NzQuMDM3LDg4MS4zNTEgMTY3NC4yLDg4MS44MzkgMTY3NC4yLDg4Mi4yODdDMTY3My43MTEsODgzLjgzMyAxNjczLjQ2Nyw4ODQuODEgMTY3My40NjcsODg1LjIxN0wxNjczLjcxMSw4ODUuMjE3TDE2NzMuNDY3LDg4NS43MDVMMTY3My40NjcsODg2LjE5M0MxNjczLjUwOCw4ODcuMTI5IDE2NzMuNzUyLDg4OC4wMjQgMTY3NC4yLDg4OC44NzlDMTY3My44NzQsODg5LjUzIDE2NzMuNzExLDg5MC40MjUgMTY3My43MTEsODkxLjU2NEwxNjczLjcxMSw4OTMuNTE4QzE2NzMuNzExLDg5My42OCAxNjczLjc5Myw4OTMuNzYyIDE2NzMuOTU2LDg5My43NjJMMTY3My43MTEsODk0LjI1TDE2NzMuNzExLDg5NC40OTRDMTY3My43NTIsODk1LjMwOCAxNjczLjkxNSw4OTUuNzE1IDE2NzQuMiw4OTUuNzE1TDE2NzMuOTU2LDg5Ni4yMDNMMTY3My45NTYsODk3LjkxMkMxNjczLjk1Niw4OTguMDc1IDE2NzQuMDM3LDg5OC4xNTYgMTY3NC4yLDg5OC4xNTZMMTY3My43MTEsODk5LjEzM0wxNjczLjk1Niw5MDAuMzUzQzE2NzMuNjMsOTAyLjc5NSAxNjczLjQ2Nyw5MDQuNTg1IDE2NzMuNDY3LDkwNS43MjVMMTY3My43MTEsOTA1LjcyNUwxNjczLjQ2Nyw5MDYuMjEzQzE2NzMuNTg5LDkwNi44NjQgMTY3My43NTIsOTA3LjE4OSAxNjczLjk1Niw5MDcuMTg5QzE2NzMuNjMsOTA3LjcxOCAxNjczLjQ2Nyw5MDguMjA3IDE2NzMuNDY3LDkwOC42NTRDMTY3My43OTMsOTA5LjQ2OCAxNjc0LjAzNyw5MDkuODc1IDE2NzQuMiw5MDkuODc1QzE2NzMuODc0LDkxMC40MDQgMTY3My43MTEsOTEwLjg5MiAxNjczLjcxMSw5MTEuMzRMMTY3My43MTEsOTEyLjgwNUMxNjczLjcxMSw5MTIuOTY3IDE2NzMuNzkzLDkxMy4wNDkgMTY3My45NTYsOTEzLjA0OUwxNjczLjcxMSw5MTMuNTM3TDE2NzMuNzExLDkxNC43NThDMTY3My43MTEsOTE0LjkyMSAxNjczLjc5Myw5MTUuMDAyIDE2NzMuOTU2LDkxNS4wMDJMMTY3My43MTEsOTE1LjQ5QzE2NzMuNzkzLDkxNy4yODEgMTY3My45NTYsOTE4LjE3NiAxNjc0LjIsOTE4LjE3NkwxNjczLjk1Niw5MTguNjY0TDE2NzMuOTU2LDkxOS44ODVDMTY3My45NTYsOTIwLjA0OCAxNjc0LjAzNyw5MjAuMTI5IDE2NzQuMiw5MjAuMTI5QzE2NzMuODc0LDkyMC42NTggMTY3My43MTEsOTIxLjA2NSAxNjczLjcxMSw5MjEuMzVDMTY3NC4wMzcsOTIxLjg3OSAxNjc0LjIsOTIyLjM2NyAxNjc0LjIsOTIyLjgxNEMxNjc0LjIsOTIzLjE0IDE2NzMuOTU2LDkyMy43MSAxNjczLjQ2Nyw5MjQuNTIzQzE2NzMuNjcxLDkyNS42NjMgMTY3My45MTUsOTI2LjIzMiAxNjc0LjIsOTI2LjIzMkwxNjczLjQ2Nyw5MjguNDNDMTY3My41ODksOTI5LjA4MSAxNjczLjc1Miw5MjkuNDA2IDE2NzMuOTU2LDkyOS40MDZDMTY3My45NTYsOTMwLjE3OSAxNjcyLjk3OSw5MzAuODMgMTY3MS4wMjYsOTMxLjM1OUwxNjY3LjYwOCw5MzAuNjI3QzE2NjYuMzA2LDkzMC43OSAxNjY1LjY1NSw5MzEuMDM0IDE2NjUuNjU1LDkzMS4zNTlDMTY2NS4xMjYsOTMxLjAzNCAxNjY0LjYzOCw5MzAuODcxIDE2NjQuMTksOTMwLjg3MUMxNjY0LjAyNyw5MzAuODcxIDE2NjMuOTQ2LDkzMC45NTIgMTY2My45NDYsOTMxLjExNUwxNjYyLjk2OSw5MzAuNjI3QzE2NjEuOTkzLDkzMC43NDkgMTY2MS41MDQsOTMwLjkxMiAxNjYxLjUwNCw5MzEuMTE1TDE2NjEuMDE2LDkzMC44NzFMMTY2MC43NzIsOTMwLjg3MUMxNjU5Ljk1OCw5MzAuOTEyIDE2NTkuNTUxLDkzMS4wNzUgMTY1OS41NTEsOTMxLjM1OUMxNjU5LjAyMiw5MzEuMDM0IDE2NTguNTM0LDkzMC44NzEgMTY1OC4wODYsOTMwLjg3MUMxNjU3LjkyNCw5MzAuODcxIDE2NTcuODQyLDkzMC45NTIgMTY1Ny44NDIsOTMxLjExNUMxNjU3LjAyOSw5MzAuNzkgMTY1Ni4zNzcsOTMwLjYyNyAxNjU1Ljg4OSw5MzAuNjI3TDE2NTQuOTEzLDkzMS4xMTVMMTY1Mi43MTUsOTMwLjg3MUwxNjUxLjQ5NSw5MzEuMTE1TDE2NTAuMDMsOTMwLjg3MUMxNjQ5LjU0Miw5MzEuMDM0IDE2NDkuMjk3LDkzMS4xOTcgMTY0OS4yOTcsOTMxLjM1OUwxNjQ4LjgwOSw5MzEuMTE1TDE2NDYuNjEyLDkzMS4xMTVDMTY0Ni40NDksOTMxLjExNSAxNjQ2LjM2OCw5MzEuMTk3IDE2NDYuMzY4LDkzMS4zNTlDMTY0NS44MzksOTMxLjAzNCAxNjQ1LjM1LDkzMC44NzEgMTY0NC45MDMsOTMwLjg3MUwxNjQ0LjY1OSw5MzAuODcxQzE2NDQuNDk2LDkzMC44NzEgMTY0NC40MTUsOTMwLjk1MiAxNjQ0LjQxNSw5MzEuMTE1TDE2NDMuOTI2LDkzMC44NzFDMTY0My4zOTcsOTMwLjg3MSAxNjQyLjk5LDkzMC45NTIgMTY0Mi43MDYsOTMxLjExNUwxNjQxLjI0MSw5MzAuODcxTDE2MzkuNzc2LDkzMC44NzFDMTYzOS40MSw5MzAuODcxIDE2MzkuMDg0LDkzMC45NTIgMTYzOC43OTksOTMxLjExNUMxNjM4LjUxNSw5MzAuOTUyIDE2MzguMTg5LDkzMC44NzEgMTYzNy44MjMsOTMwLjg3MUwxNjM2LjYwMiw5MzAuODcxQzE2MzYuNDM5LDkzMC44NzEgMTYzNi4zNTgsOTMwLjk1MiAxNjM2LjM1OCw5MzEuMTE1QzE2MzYuMDMyLDkzMC45NTIgMTYzNS43ODgsOTMwLjg3MSAxNjM1LjYyNiw5MzAuODcxQzE2MzUuMDk3LDkzMC44NzEgMTYzMy43MTMsOTMwLjc5IDE2MzEuNDc1LDkzMC42MjdMMTYzMS40NzUsOTMwLjg3MUwxNjMwLjk4Nyw5MzAuNjI3QzE2MjkuODg4LDkzMC43OSAxNjI5LjMxOSw5MzEuMDM0IDE2MjkuMjc4LDkzMS4zNTlDMTYyOC43NDksOTMxLjAzNCAxNjI4LjI2MSw5MzAuODcxIDE2MjcuODEzLDkzMC44NzFMMTYyNS42MTYsOTMwLjg3MUMxNjI1LjQ1Myw5MzAuODcxIDE2MjUuMzcyLDkzMC45NTIgMTYyNS4zNzIsOTMxLjExNUMxNjI1LjA0Niw5MzAuOTUyIDE2MjQuMzE0LDkzMC43OSAxNjIzLjE3NCw5MzAuNjI3QzE2MjEuNzUsOTMwLjc5IDE2MjAuNTMsOTMwLjg3MSAxNjE5LjUxMiw5MzAuODcxTDE2MTguNzgsOTMwLjg3MUMxNjE4LjYxNyw5MzAuODcxIDE2MTguNTM2LDkzMC45NTIgMTYxOC41MzYsOTMxLjExNUMxNjE4LjI1MSw5MzAuOTUyIDE2MTcuMjc0LDkzMC43OSAxNjE1LjYwNiw5MzAuNjI3QzE2MTQuNjI5LDkzMC44NzEgMTYxNC4xNDEsOTMxLjExNSAxNjE0LjE0MSw5MzEuMzU5TDE2MTIuNDMyLDkzMS4xMTVMMTYwOS45OTEsOTMxLjExNUwxNjA5LjUwMiw5MzEuMzU5QzE2MDkuNTAyLDkzMS4yMzcgMTYwOS4yNTgsOTMwLjk5MyAxNjA4Ljc3LDkzMC42MjdDMTYwOC4zNjMsOTMwLjg3MSAxNjA3LjQ2OCw5MzEuMTE1IDE2MDYuMDg1LDkzMS4zNTlMMTYwNC44NjQsOTMwLjYyN0wxNjA0LjYyLDkzMC42MjdDMTYwMy45NjksOTMwLjk1MiAxNjAzLjY0Myw5MzEuMTk3IDE2MDMuNjQzLDkzMS4zNTlDMTYwMy4xMTQsOTMxLjAzNCAxNjAyLjYyNiw5MzAuODcxIDE2MDIuMTc4LDkzMC44NzFMMTYwMi4xNzgsOTMxLjExNUwxNjAxLjY5LDkzMC44NzFMMTYwMC45NTgsOTMwLjg3MUwxNjAwLjQ2OSw5MzEuMTE1QzE1OTkuOTgxLDkzMC4zODMgMTU5OS43MzcsOTI5LjgxMyAxNTk5LjczNyw5MjkuNDA2QzE1OTkuOSw5MjcuMzcyIDE1OTkuOTgxLDkyNi4xNTEgMTU5OS45ODEsOTI1Ljc0NEMxNTk5Ljk4MSw5MjQuOTMgMTU5OS44MTgsOTI0LjUyMyAxNTk5LjQ5Myw5MjQuNTIzQzE1OTkuODE4LDkyMy44NzIgMTU5OS45ODEsOTIzLjMwMyAxNTk5Ljk4MSw5MjIuODE0TDE1OTkuNzM3LDkyMi44MTRMMTU5OS45ODEsOTIyLjMyNkMxNTk5Ljk4MSw5MjEuNzU2IDE1OTkuOSw5MjEuMDI0IDE1OTkuNzM3LDkyMC4xMjlMMTU5OS45ODEsOTE4LjQyQzE1OTkuODE4LDkxNi44NzQgMTU5OS43MzcsOTE1LjMyNyAxNTk5LjczNyw5MTMuNzgxTDE1OTkuNzM3LDkxMy41MzdDMTU5OS43MzcsOTEzLjM3NCAxNTk5LjY1NSw5MTMuMjkzIDE1OTkuNDkzLDkxMy4yOTNDMTU5OS44MTgsOTEyLjc2NCAxNTk5Ljk4MSw5MTIuMzU3IDE1OTkuOTgxLDkxMi4wNzJDMTU5OS42NTUsOTExLjU0MyAxNTk5LjQ5Myw5MTEuMTM2IDE1OTkuNDkzLDkxMC44NTJMMTU5OS43MzcsOTA3LjQzNEwxNTk5LjQ5Myw5MDcuNDM0QzE1OTkuODE4LDkwNi45MDUgMTU5OS45ODEsOTA2LjQxNiAxNTk5Ljk4MSw5MDUuOTY5TDE1OTkuOTgxLDkwMy43NzFDMTU5OS45ODEsOTAyLjk1OCAxNTk5LjgxOCw5MDIuNTUxIDE1OTkuNDkzLDkwMi41NTFMMTU5OS43MzcsOTAyLjA2MkMxNTk5LjczNyw5MDEuNDkzIDE1OTkuNjU1LDkwMC43NiAxNTk5LjQ5Myw4OTkuODY1QzE1OTkuOTgxLDg5OS4wMTEgMTYwMC4yMjUsODk4LjE5NyAxNjAwLjIyNSw4OTcuNDI0QzE2MDAuMjI1LDg5Ny4yNjEgMTYwMC4xNDQsODk3LjE4IDE1OTkuOTgxLDg5Ny4xOEwxNjAwLjIyNSw4OTYuNjkxTDE2MDAuMjI1LDg5NS45NTlDMTU5OS45LDg5NS4zMDggMTU5OS42NTUsODk0Ljk4MiAxNTk5LjQ5Myw4OTQuOTgyTDE1OTkuNzM3LDg5NC40OTRMMTU5OS43MzcsODkzLjc2MkMxNTk5LjczNyw4OTMuNTk5IDE1OTkuNjU1LDg5My41MTggMTU5OS40OTMsODkzLjUxOEMxNTk5Ljk4MSw4OTIuNDYgMTYwMC4yMjUsODkxLjcyNyAxNjAwLjIyNSw4OTEuMzJMMTYwMC4yMjUsODkxLjA3NkMxNTk5LjksODkwLjQyNSAxNTk5LjY1NSw4OTAuMSAxNTk5LjQ5Myw4OTAuMUMxNTk5LjgxOCw4ODkuNTcxIDE1OTkuOTgxLDg4OS4wODIgMTU5OS45ODEsODg4LjYzNUwxNTk5Ljk4MSw4ODcuNjU4QzE1OTkuOTgxLDg4Ny4wODkgMTU5OS45LDg4Ni4zNTYgMTU5OS43MzcsODg1LjQ2MUMxNTk5LjksODg1LjIxNyAxNTk5Ljk4MSw4ODQuNzI4IDE1OTkuOTgxLDg4My45OTZMMTU5OS43MzcsODgzLjk5NkwxNTk5Ljk4MSw4ODMuNTA4TDE1OTkuOTgxLDg4My4yNjRDMTU5OS45ODEsODgyLjEyNCAxNTk5LjgxOCw4ODEuNTU1IDE1OTkuNDkzLDg4MS41NTVDMTU5OS44MTgsODgwLjc0MSAxNjAwLjA2Miw4ODAuMzM0IDE2MDAuMjI1LDg4MC4zMzRMMTU5OS45ODEsODc5Ljg0NkwxNTk5Ljk4MSw4NzguMTM3QzE1OTkuOTgxLDg3Ny45NzQgMTU5OS44MTgsODc3LjMyMyAxNTk5LjQ5Myw4NzYuMTg0QzE1OTkuNjE1LDg3NS4yMDcgMTU5OS44NTksODc0LjcxOSAxNjAwLjIyNSw4NzQuNzE5QzE1OTkuOSw4NzMuOTA1IDE1OTkuNjU1LDg3My40OTggMTU5OS40OTMsODczLjQ5OEMxNTk5LjgxOCw4NzIuNjQ0IDE1OTkuOTgxLDg3MS45OTIgMTU5OS45ODEsODcxLjU0NUMxNTk5LjgxOCw4NzEuMDU3IDE1OTkuNjU1LDg3MC44MTIgMTU5OS40OTMsODcwLjgxMkMxNTk5LjgxOCw4NzAuMjg0IDE1OTkuOTgxLDg2OS44NzcgMTU5OS45ODEsODY5LjU5MkwxNTk5LjczNyw4NjguNjE1TDE1OTkuOTgxLDg2OC4xMjdMMTU5OS40OTMsODY2LjkwNkMxNTk5LjYxNSw4NjYuMjU1IDE1OTkuNzc4LDg2NS45MyAxNTk5Ljk4MSw4NjUuOTNMMTU5OS43MzcsODY0Ljk1M0wxNTk5Ljk4MSw4NjIuNTEyQzE1OTkuODE4LDg2Mi4wMjMgMTU5OS42NTUsODYxLjc3OSAxNTk5LjQ5Myw4NjEuNzc5TDE1OTkuNzM3LDg1OC44NUwxNTk5LjczNyw4NTUuNjc2QzE1OTkuNzM3LDg1NS4xMDYgMTU5OS44MTgsODU0LjM3NCAxNTk5Ljk4MSw4NTMuNDc4QzE1OTkuODU5LDg1Mi44MjcgMTU5OS42OTYsODUyLjUwMiAxNTk5LjQ5Myw4NTIuNTAyTDE1OTkuOTgxLDg1MS41MjVDMTU5OS42NTUsODUwLjk5NiAxNTk5LjQ5Myw4NTAuNTA4IDE1OTkuNDkzLDg1MC4wNjFMMTU5OS40OTMsODQ5LjgxNkwxNTk5Ljk4MSw4NDguMTA3TDE1OTkuNDkzLDg0Ny4xMzFDMTU5OS43MzcsODQ3LjEzMSAxNjAwLjIyNSw4NDYuMzk4IDE2MDAuOTU4LDg0NC45MzRMMTYwMS40NDYsODQ0LjkzNEwxNjAyLjY2Nyw4NDUuMTc4QzE2MDMuMzE4LDg0NS4wNTYgMTYwMy42NDMsODQ0Ljg5MyAxNjAzLjY0Myw4NDQuNjg5Wk0xNjM3LjgyMyw4NTAuNzkzTDE2MzYuNjAyLDg1MC41NDlDMTYzNi40MzksODUwLjU0OSAxNjM1Ljc4OCw4NTAuNzEyIDE2MzQuNjQ5LDg1MS4wMzdDMTYzNC4yNDIsODUxLjAzNyAxNjMzLjAyMSw4NTAuOTU2IDE2MzAuOTg3LDg1MC43OTNMMTYzMC40OTksODUxLjAzN0MxNjMwLjIxNCw4NTAuODc0IDE2MjkuODg4LDg1MC43OTMgMTYyOS41MjIsODUwLjc5M0wxNjI4Ljc5LDg1MC43OTNDMTYyOC41ODYsODUwLjc5MyAxNjI4LjI2MSw4NTEuMiAxNjI3LjgxMyw4NTIuMDE0QzE2MjcuODU0LDg1My4xNTMgMTYyOC4wMTYsODUzLjcyMyAxNjI4LjMwMSw4NTMuNzIzQzE2MjcuOTc2LDg1NC4yMTEgMTYyNy44MTMsODU0Ljc4MSAxNjI3LjgxMyw4NTUuNDMyQzE2MjcuODU0LDg1Ni43MzQgMTYyOC4wMTYsODU3LjM4NSAxNjI4LjMwMSw4NTcuMzg1TDE2MjguMDU3LDg1Ny44NzNMMTYyOC4wNTcsODU4LjYwNUMxNjI4LjA1Nyw4NTguNzY4IDE2MjguMTM5LDg1OC44NSAxNjI4LjMwMSw4NTguODVMMTYyNy44MTMsODYwLjU1OUMxNjI4LjMwMSw4NjEuNDU0IDE2MjguNTQ1LDg2Mi4xMDUgMTYyOC41NDUsODYyLjUxMkMxNjI4LjU0NSw4NjIuNzk3IDE2MjguMzgzLDg2NC40MjQgMTYyOC4wNTcsODY3LjM5NUMxNjI4LjIyLDg2Ny44ODMgMTYyOC4zODMsODY4LjEyNyAxNjI4LjU0NSw4NjguMTI3TDE2MjguMzAxLDg2OC42MTVMMTYyOC4zMDEsODcwLjA4QzE2MjguMzAxLDg3MC4yNDMgMTYyOC4zODMsODcwLjMyNCAxNjI4LjU0NSw4NzAuMzI0TDE2MjguMzAxLDg3MC44MTJDMTYyOC4zMDEsODcxLjUwNCAxNjI4LjM4Myw4NzIuMzk5IDE2MjguNTQ1LDg3My40OThDMTYyOC4zODMsODczLjc4MyAxNjI4LjMwMSw4NzQuMTA4IDE2MjguMzAxLDg3NC40NzVMMTYyOC41NDUsODc0LjQ3NUMxNjI4LjM4Myw4NzQuNzU5IDE2MjguMjIsODc1LjQ5MiAxNjI4LjA1Nyw4NzYuNjcyQzE2MjguMzgzLDg3Ny44OTMgMTYyOC41NDUsODc5LjAzMiAxNjI4LjU0NSw4ODAuMDlMMTYyOC41NDUsODgwLjMzNEMxNjI4LjU0NSw4ODEuMDI2IDE2MjguMzgzLDg4Mi44MTYgMTYyOC4wNTcsODg1LjcwNUwxNjI4LjU0NSw4ODUuOTQ5TDE2MjguMzAxLDg4Ny42NThMMTYyOC4zMDEsODg4LjE0NkMxNjI4LjMwMSw4ODguMzA5IDE2MjguMzgzLDg4OC4zOTEgMTYyOC41NDUsODg4LjM5MUwxNjI4LjMwMSw4ODguODc5TDE2MjguMzAxLDg4OS4zNjdMMTYyOC41NDUsODkxLjA3NkMxNjI4LjIyLDg5MS4xMTcgMTYyOC4wNTcsODkxLjI4IDE2MjguMDU3LDg5MS41NjRDMTYyOC4wNTcsODkyLjEzNCAxNjI4LjEzOSw4OTIuODY3IDE2MjguMzAxLDg5My43NjJMMTYyOC4wNTcsODk0LjI1QzE2MjguMzgzLDg5NC45MDEgMTYyOC41NDUsODk1LjQ3MSAxNjI4LjU0NSw4OTUuOTU5TDE2MjguMzAxLDg5Ny42NjhMMTYyOC41NDUsODk3LjY2OEMxNjI4LjIyLDg5OC4zMTkgMTYyOC4wNTcsODk4LjgwNyAxNjI4LjA1Nyw4OTkuMTMzQzE2MjguMzgzLDg5OS42NjIgMTYyOC41NDUsOTAwLjE1IDE2MjguNTQ1LDkwMC41OThMMTYyOC41NDUsOTAxLjU3NEwxNjI4LjA1Nyw5MDUuOTY5QzE2MjguMDU3LDkwNi43ODMgMTYyOC4yMiw5MDcuMTg5IDE2MjguNTQ1LDkwNy4xODlMMTYyOC4zMDEsOTA4LjQxTDE2MjguMzAxLDkwOS4xNDNDMTYyOC4zMDEsOTA5LjMwNSAxNjI4LjM4Myw5MDkuMzg3IDE2MjguNTQ1LDkwOS4zODdDMTYyOC4yMiw5MDkuOTE2IDE2MjguMDU3LDkxMC40MDQgMTYyOC4wNTcsOTEwLjg1MkwxNjI4LjU0NSw5MTIuNTYxTDE2MjguNTQ1LDkxNC41MTRMMTYyOC4wNTcsOTE1LjI0NkMxNjI4LjEzOSw5MTYuODc0IDE2MjguMzAxLDkxNy42ODcgMTYyOC41NDUsOTE3LjY4N0wxNjI4LjMwMSw5MTguMTc2QzE2MjguMzAxLDkyMC40OTUgMTYyOS4yNzgsOTIyLjUzIDE2MzEuMjMxLDkyNC4yNzlDMTYzMS42NzksOTI0LjY4NiAxNjMzLjE0Myw5MjUuMTc0IDE2MzUuNjI2LDkyNS43NDRDMTYzNy44MjMsOTI1Ljc0NCAxNjM5LjM2OSw5MjUuMjU2IDE2NDAuMjY0LDkyNC4yNzlDMTY0Mi44NjgsOTIzLjgzMiAxNjQ0LjE3LDkyMS40NzIgMTY0NC4xNyw5MTcuMTk5TDE2NDQuMTcsOTEzLjUzN0wxNjQ0LjY1OSw5MTIuODA1TDE2NDQuNjU5LDkxMS4wOTZDMTY0NC42NTksOTEwLjc3IDE2NDQuNDk2LDkxMC42MDcgMTY0NC4xNyw5MTAuNjA3QzE2NDQuMzMzLDkwOS40MjcgMTY0NC40MTUsOTA4Ljc3NiAxNjQ0LjQxNSw5MDguNjU0TDE2NDQuMTcsOTA2LjQ1N0MxNjQ0LjQ5Niw5MDUuOTI4IDE2NDQuNjU5LDkwNS40NCAxNjQ0LjY1OSw5MDQuOTkyQzE2NDQuNjU5LDkwNC4xMzggMTY0NC41NzcsOTAyLjc1NCAxNjQ0LjQxNSw5MDAuODQyTDE2NDQuNjU5LDg5OC40TDE2NDQuNDE1LDg5Ny40MjRMMTY0NC42NTksODk1Ljk1OUMxNjQ0LjQ5Niw4OTQuNzc5IDE2NDQuMzMzLDg5NC4wNDcgMTY0NC4xNyw4OTMuNzYyQzE2NDQuMzMzLDg5My40NzcgMTY0NC40MTUsODkzLjE1MSAxNjQ0LjQxNSw4OTIuNzg1QzE2NDQuNDE1LDg5Mi4yNTYgMTY0NC4zMzMsODkxLjg0OSAxNjQ0LjE3LDg5MS41NjRMMTY0NC40MTUsODkwLjFMMTY0NC40MTUsODg5Ljg1NUwxNjQzLjkyNiw4ODkuMTIzTDE2NDMuOTI2LDg4OC44NzlDMTY0NC40MTUsODg4LjM1IDE2NDQuNjU5LDg4Ny45NDMgMTY0NC42NTksODg3LjY1OEwxNjQzLjkyNiw4ODIuNzc1QzE2NDQuMjUyLDg4MS42NzcgMTY0NC40MTUsODc5Ljk2OCAxNjQ0LjQxNSw4NzcuNjQ4QzE2NDQuMTMsODc3LjY0OCAxNjQzLjg4Niw4NzcuMTYgMTY0My42ODIsODc2LjE4NEwxNjQ0LjY1OSw4NzMuMjU0TDE2NDQuNjU5LDg3Mi43NjZMMTY0My45MjYsODcwLjMyNEMxNjQ0LjE3LDg3MC4zMjQgMTY0NC40MTUsODcwLjA4IDE2NDQuNjU5LDg2OS41OTJDMTY0NC4zMzMsODY2LjQ5OSAxNjQ0LjE3LDg2NC44NzIgMTY0NC4xNyw4NjQuNzA5QzE2NDQuMzMzLDg2NC4zODMgMTY0NC40MTUsODY0LjEzOSAxNjQ0LjQxNSw4NjMuOTc3TDE2NDUuNjM1LDg2NC4yMjFMMTY0NS44NzksODY0LjIyMUMxNjQ2LjIwNSw4NjQuMjIxIDE2NDYuMzY4LDg2NC4wNTggMTY0Ni4zNjgsODYzLjczMkMxNjQ3LjgzMyw4NjQuMDU4IDE2NDguODkxLDg2NC4yMjEgMTY0OS41NDIsODY0LjIyMUMxNjUwLjM1NSw4NjMuNzMyIDE2NTEuNDEzLDg2My40ODggMTY1Mi43MTUsODYzLjQ4OEwxNjUzLjQ0OCw4NjMuNDg4QzE2NTQuNTg3LDg2My44MTQgMTY1NS4yMzgsODYzLjk3NyAxNjU1LjQwMSw4NjMuOTc3QzE2NjAuMDQsODYzLjQ4OCAxNjYyLjcyNSw4NjIuMDIzIDE2NjMuNDU4LDg1OS41ODJDMTY2My43ODMsODU5LjU4MiAxNjYzLjk0Niw4NTkuMTc1IDE2NjMuOTQ2LDg1OC4zNjFMMTY2My45NDYsODU3LjM4NUMxNjYzLjk0Niw4NTQuNDU1IDE2NjEuNTA0LDg1Mi4wOTUgMTY1Ni42MjIsODUwLjMwNUMxNjU1Ljc2Nyw4NTAuMzA1IDE2NTQuNzA5LDg1MC41NDkgMTY1My40NDgsODUxLjAzN0MxNjUyLjM5LDg1MC43MTIgMTY1MS42NTcsODUwLjU0OSAxNjUxLjI1MSw4NTAuNTQ5QzE2NTAuODQ0LDg1MC44NzQgMTY1MC41MTgsODUxLjAzNyAxNjUwLjI3NCw4NTEuMDM3TDE2NDkuMDUzLDg1MC4zMDVMMTY0OC41NjUsODUwLjMwNUwxNjQ3LjgzMyw4NTAuNzkzQzE2NDYuOTM3LDg1MC42MyAxNjQ2LjI4Niw4NTAuNTQ5IDE2NDUuODc5LDg1MC41NDlDMTY0NC44NjIsODUwLjg3NCAxNjQ0LjIxMSw4NTEuMDM3IDE2NDMuOTI2LDg1MS4wMzdDMTY0My4wMzEsODUwLjcxMiAxNjQxLjI0MSw4NTAuNDY3IDE2MzguNTU1LDg1MC4zMDVDMTYzOC4wNjcsODUwLjQ2NyAxNjM3LjgyMyw4NTAuNjMgMTYzNy44MjMsODUwLjc5M1pNMTYwOC4yODIsODYwLjA3QzE2MDkuMDk2LDg2MS4wNDcgMTYwOS41ODQsODYxLjUzNSAxNjA5Ljc0Nyw4NjEuNTM1TDE2MTAuOTY3LDg2MS41MzVDMTYxMC45NjcsODYyLjY3NCAxNjExLjYxOCw4NjMuMjQ0IDE2MTIuOTIsODYzLjI0NEMxNjEzLjY5NCw4NjMuMjQ0IDE2MTQuMjYzLDg2My40MDcgMTYxNC42MjksODYzLjczMkwxNjE1LjYwNiw4NjMuNzMyQzE2MTYuMjU3LDg2My43MzIgMTYxNy4zMTUsODYzLjg3NSAxNjE4Ljc4LDg2NC4xNkMxNjIwLjQwNyw4NjQuMTYgMTYyMS4yMjEsODY0LjAzMiAxNjIxLjIyMSw4NjMuNzc3QzE2MjEuMzg0LDg2My40NzkgMTYyMS40NjUsODYzLjEzOSAxNjIxLjQ2NSw4NjIuNzU2TDE2MjEuNDY1LDg1OC42MDVDMTYyMS40NjUsODU4LjAzNiAxNjIxLjU0Nyw4NTcuMzAzIDE2MjEuNzEsODU2LjQwOEMxNjIxLjU4Nyw4NTUuNzU3IDE2MjEuNDI1LDg1NS40MzIgMTYyMS4yMjEsODU1LjQzMkwxNjIxLjcxLDg1NC40NTVDMTYyMS4zODQsODUzLjkyNiAxNjIxLjIyMSw4NTMuNDM4IDE2MjEuMjIxLDg1Mi45OUwxNjIxLjIyMSw4NTIuNzQ2QzE2MjEuMjIxLDg1Mi41ODMgMTYyMS4zODQsODUxLjkzMiAxNjIxLjcxLDg1MC43OTNMMTYyMC43MzMsODUwLjc5M0MxNjIwLjU3LDg1MC43OTMgMTYyMC40ODksODUwLjg3NCAxNjIwLjQ4OSw4NTEuMDM3TDE2MjAuMDAxLDg1MC43OTNMMTYxNy4zMTUsODUwLjc5M0MxNjE2Ljk0OSw4NTAuNzkzIDE2MTYuNjIzLDg1MC44NzQgMTYxNi4zMzgsODUxLjAzN0MxNjE2LjA1NCw4NTAuODc0IDE2MTUuNzI4LDg1MC43OTMgMTYxNS4zNjIsODUwLjc5M0MxNjExLjYxOCw4NTEuNzcgMTYwOS43NDcsODUyLjY2NSAxNjA5Ljc0Nyw4NTMuNDc4QzE2MDguNzcsODU0LjUzNiAxNjA4LjI4Miw4NTYuNzM0IDE2MDguMjgyLDg2MC4wN1oiIHN0eWxlPSJmaWxsOnJnYigxMjgsMTI4LDEyOCk7ZmlsbC1ydWxlOm5vbnplcm87Ii8+CiAgICAgICAgICAgIDxwYXRoIGQ9Ik0xNjc1LjM1OSw4NDQuNjg5QzE2NzYuMTMzLDg0NS4wMTUgMTY3Ny4xMDksODQ1LjE3OCAxNjc4LjI4OSw4NDUuMTc4QzE2NzguNDkzLDg0NS4xNzggMTY3OS4zMDYsODQ1LjA5NiAxNjgwLjczMSw4NDQuOTM0QzE2ODEuMzgyLDg0NS4wNTYgMTY4MS43MDcsODQ1LjIxOCAxNjgxLjcwNyw4NDUuNDIyQzE2ODIuODQ2LDg0NS4yNTkgMTY4My41NzksODQ1LjA5NiAxNjgzLjkwNCw4NDQuOTM0TDE2ODUuNjEzLDg0NS4xNzhDMTY4Ni4wMiw4NDUuMTc4IDE2ODYuNjcxLDg0NS4wNzYgMTY4Ny41NjYsODQ0Ljg3M0MxNjg4LjQyMSw4NDUuMDM1IDE2ODkuMjM1LDg0NS4xMTcgMTY5MC4wMDgsODQ1LjExN0MxNjkyLjA0Miw4NDUuMTE3IDE2OTMuMDYsODQ0Ljk3NCAxNjkzLjA2LDg0NC42ODlDMTY5My43OTIsODQ1LjA5NiAxNjk0LjYwNiw4NDUuMyAxNjk1LjUwMSw4NDUuM0wxNjk1LjUwMSw4NDQuOTM0TDE2OTUuOTg5LDg0NS4zTDE2OTYuNzIyLDg0NS4zQzE2OTYuODg0LDg0NS4zIDE2OTYuOTY2LDg0NS4xNzggMTY5Ni45NjYsODQ0LjkzNEwxNjk3LjQ1NCw4NDUuM0wxNjk4LjY3NSw4NDUuM0MxNjk5LjQ4OSw4NDUuMyAxNjk5Ljg5Niw4NDUuMDk2IDE2OTkuODk2LDg0NC42ODlDMTcwMC40MjUsODQ1LjA5NiAxNzAwLjkxMyw4NDUuMyAxNzAxLjM2LDg0NS4zTDE3MDIuMDkzLDg0NS4zQzE3MDIuOTA3LDg0NS4zIDE3MDMuMzE0LDg0NS4wOTYgMTcwMy4zMTQsODQ0LjY4OUMxNzA1LjQyOSw4NDUuMTM3IDE3MDYuNDg3LDg0NS40MjIgMTcwNi40ODcsODQ1LjU0NEMxNzA3LjMwMSw4NDUuMTM3IDE3MDcuNzA4LDg0NC44NTIgMTcwNy43MDgsODQ0LjY4OUwxNzA4LjE5Niw4NDQuOTM0TDE3MDguOTI5LDg0NC45MzRDMTcwOS4wOTIsODQ0LjkzNCAxNzA5LjE3Myw4NDQuODUyIDE3MDkuMTczLDg0NC42ODlDMTcwOS41OCw4NDQuNjg5IDE3MTAuMjMxLDg0NS4zNCAxNzExLjEyNiw4NDYuNjQzQzE3MTAuODAxLDg0Ny4xNzIgMTcxMC42MzgsODQ3LjU3OCAxNzEwLjYzOCw4NDcuODYzQzE3MTAuODAxLDg0OC4zNTIgMTcxMC45NjMsODQ4LjU5NiAxNzExLjEyNiw4NDguNTk2QzE3MTAuNjM4LDg0OS40MDkgMTcxMC4zOTQsODUwLjA2MSAxNzEwLjM5NCw4NTAuNTQ5QzE3MTAuNDM0LDg1MS4yIDE3MTAuNTk3LDg1MS41MjUgMTcxMC44ODIsODUxLjUyNUMxNzEwLjU1Niw4NTIuMDU0IDE3MTAuMzk0LDg1Mi41NDMgMTcxMC4zOTQsODUyLjk5QzE3MTAuMzk0LDg1My44MDQgMTcxMC41NTYsODU0LjIxMSAxNzEwLjg4Miw4NTQuMjExQzE3MTAuNTU2LDg1NC42OTkgMTcxMC4zOTQsODU1LjI2OSAxNzEwLjM5NCw4NTUuOTJDMTcxMC40MzQsODU3LjIyMiAxNzEwLjU5Nyw4NTcuODczIDE3MTAuODgyLDg1Ny44NzNMMTcxMC42MzgsODU4LjM2MUwxNzEwLjYzOCw4NTkuMDk0QzE3MTAuNjM4LDg1OS4yNTYgMTcxMC43MTksODU5LjMzOCAxNzEwLjg4Miw4NTkuMzM4TDE3MTAuMzk0LDg2MS4wNDdDMTcxMC44ODIsODYxLjg2MSAxNzExLjEyNiw4NjIuNjc0IDE3MTEuMTI2LDg2My40ODhDMTcxMS4xMjYsODYzLjk3NyAxNzEwLjg4Miw4NjUuMTE2IDE3MTAuMzk0LDg2Ni45MDZMMTcxMC4zOTQsODY3LjE1QzE3MTAuMzk0LDg2Ny4zMTMgMTcxMC40NzUsODY3LjM5NSAxNzEwLjYzOCw4NjcuMzk1QzE3MTAuNDc1LDg2Ny43MiAxNzEwLjM5NCw4NjcuOTY0IDE3MTAuMzk0LDg2OC4xMjdDMTcxMC43Niw4NjkuOTE3IDE3MTEuMDA0LDg3MC44MTIgMTcxMS4xMjYsODcwLjgxMkwxNzEwLjM5NCw4NzIuMDMzQzE3MTAuNjM4LDg3My45ODYgMTcxMC44ODIsODc0Ljk2MyAxNzExLjEyNiw4NzQuOTYzQzE3MTAuODAxLDg3NS43NzcgMTcxMC42MzgsODc2LjQyOCAxNzEwLjYzOCw4NzYuOTE2QzE3MTAuNjM4LDg3Ni45OTcgMTcxMC44MDEsODc3Ljg5MyAxNzExLjEyNiw4NzkuNjAyQzE3MTAuODAxLDg4MC4xMzEgMTcxMC42MzgsODgwLjUzNyAxNzEwLjYzOCw4ODAuODIyQzE3MTAuOTYzLDg4MS4zNTEgMTcxMS4xMjYsODgxLjgzOSAxNzExLjEyNiw4ODIuMjg3QzE3MTAuNjM4LDg4My44MzMgMTcxMC4zOTQsODg0LjgxIDE3MTAuMzk0LDg4NS4yMTdMMTcxMC42MzgsODg1LjIxN0wxNzEwLjM5NCw4ODUuNzA1TDE3MTAuMzk0LDg4Ni4xOTNDMTcxMC40MzQsODg3LjEyOSAxNzEwLjY3OCw4ODguMDI0IDE3MTEuMTI2LDg4OC44NzlDMTcxMC44MDEsODg5LjUzIDE3MTAuNjM4LDg5MC40MjUgMTcxMC42MzgsODkxLjU2NEwxNzEwLjYzOCw4OTMuNTE4QzE3MTAuNjM4LDg5My42OCAxNzEwLjcxOSw4OTMuNzYyIDE3MTAuODgyLDg5My43NjJMMTcxMC42MzgsODk0LjI1TDE3MTAuNjM4LDg5NC40OTRDMTcxMC42NzgsODk1LjMwOCAxNzEwLjg0MSw4OTUuNzE1IDE3MTEuMTI2LDg5NS43MTVMMTcxMC44ODIsODk2LjIwM0wxNzEwLjg4Miw4OTcuOTEyQzE3MTAuODgyLDg5OC4wNzUgMTcxMC45NjMsODk4LjE1NiAxNzExLjEyNiw4OTguMTU2TDE3MTAuNjM4LDg5OS4xMzNMMTcxMC44ODIsOTAwLjM1M0MxNzEwLjU1Niw5MDIuNzk1IDE3MTAuMzk0LDkwNC41ODUgMTcxMC4zOTQsOTA1LjcyNUwxNzEwLjYzOCw5MDUuNzI1TDE3MTAuMzk0LDkwNi4yMTNDMTcxMC41MTYsOTA2Ljg2NCAxNzEwLjY3OCw5MDcuMTg5IDE3MTAuODgyLDkwNy4xODlDMTcxMC41NTYsOTA3LjcxOCAxNzEwLjM5NCw5MDguMjA3IDE3MTAuMzk0LDkwOC42NTRDMTcxMC43MTksOTA5LjQ2OCAxNzEwLjk2Myw5MDkuODc1IDE3MTEuMTI2LDkwOS44NzVDMTcxMC44MDEsOTEwLjQwNCAxNzEwLjYzOCw5MTAuODkyIDE3MTAuNjM4LDkxMS4zNEwxNzEwLjYzOCw5MTIuODA1QzE3MTAuNjM4LDkxMi45NjcgMTcxMC43MTksOTEzLjA0OSAxNzEwLjg4Miw5MTMuMDQ5TDE3MTAuNjM4LDkxMy41MzdMMTcxMC42MzgsOTE0Ljc1OEMxNzEwLjYzOCw5MTQuOTIxIDE3MTAuNzE5LDkxNS4wMDIgMTcxMC44ODIsOTE1LjAwMkwxNzEwLjYzOCw5MTUuNDlDMTcxMC43MTksOTE3LjI4MSAxNzEwLjg4Miw5MTguMTc2IDE3MTEuMTI2LDkxOC4xNzZMMTcxMC44ODIsOTE4LjY2NEwxNzEwLjg4Miw5MTkuODg1QzE3MTAuODgyLDkyMC4wNDggMTcxMC45NjMsOTIwLjEyOSAxNzExLjEyNiw5MjAuMTI5QzE3MTAuODAxLDkyMC42NTggMTcxMC42MzgsOTIxLjA2NSAxNzEwLjYzOCw5MjEuMzVDMTcxMC45NjMsOTIxLjg3OSAxNzExLjEyNiw5MjIuMzY3IDE3MTEuMTI2LDkyMi44MTRDMTcxMS4xMjYsOTIzLjE0IDE3MTAuODgyLDkyMy43MSAxNzEwLjM5NCw5MjQuNTIzQzE3MTAuNTk3LDkyNS42NjMgMTcxMC44NDEsOTI2LjIzMiAxNzExLjEyNiw5MjYuMjMyTDE3MTAuMzk0LDkyOC40M0MxNzEwLjUxNiw5MjkuMDgxIDE3MTAuNjc4LDkyOS40MDYgMTcxMC44ODIsOTI5LjQwNkMxNzEwLjg4Miw5MzAuMTc5IDE3MDkuOTA1LDkzMC44MyAxNzA3Ljk1Miw5MzEuMzU5TDE3MDQuNTM0LDkzMC42MjdDMTcwMy4yMzIsOTMwLjc5IDE3MDIuNTgxLDkzMS4wMzQgMTcwMi41ODEsOTMxLjM1OUMxNzAyLjA1Miw5MzEuMDM0IDE3MDEuNTY0LDkzMC44NzEgMTcwMS4xMTYsOTMwLjg3MUMxNzAwLjk1NCw5MzAuODcxIDE3MDAuODcyLDkzMC45NTIgMTcwMC44NzIsOTMxLjExNUwxNjk5Ljg5Niw5MzAuNjI3QzE2OTguOTE5LDkzMC43NDkgMTY5OC40MzEsOTMwLjkxMiAxNjk4LjQzMSw5MzEuMTE1TDE2OTcuOTQyLDkzMC44NzFMMTY5Ny42OTgsOTMwLjg3MUMxNjk2Ljg4NCw5MzAuOTEyIDE2OTYuNDc4LDkzMS4wNzUgMTY5Ni40NzgsOTMxLjM1OUMxNjk1Ljk0OSw5MzEuMDM0IDE2OTUuNDYsOTMwLjg3MSAxNjk1LjAxMyw5MzAuODcxQzE2OTQuODUsOTMwLjg3MSAxNjk0Ljc2OSw5MzAuOTUyIDE2OTQuNzY5LDkzMS4xMTVDMTY5My45NTUsOTMwLjc5IDE2OTMuMzA0LDkzMC42MjcgMTY5Mi44MTUsOTMwLjYyN0wxNjkxLjIyOSw5MzAuODcxTDE2OTAuNDk2LDkzMC44NzFDMTY5MC4zMzMsOTMwLjg3MSAxNjkwLjI1Miw5MzAuOTUyIDE2OTAuMjUyLDkzMS4xMTVDMTY4OS45NjcsOTMwLjk1MiAxNjg4Ljk5MSw5MzAuNzkgMTY4Ny4zMjIsOTMwLjYyN0MxNjg2LjM0Niw5MzAuODcxIDE2ODUuODU3LDkzMS4xMTUgMTY4NS44NTcsOTMxLjM1OUwxNjg0LjE0OCw5MzEuMTE1TDE2ODEuNzA3LDkzMS4xMTVMMTY4MS4yMTksOTMxLjM1OUMxNjgxLjIxOSw5MzEuMjM3IDE2ODAuOTc1LDkzMC45OTMgMTY4MC40ODYsOTMwLjYyN0MxNjgwLjA3OSw5MzAuODcxIDE2NzkuMTg0LDkzMS4xMTUgMTY3Ny44MDEsOTMxLjM1OUwxNjc2LjU4LDkzMC42MjdMMTY3Ni4zMzYsOTMwLjYyN0MxNjc1LjY4NSw5MzAuOTUyIDE2NzUuMzU5LDkzMS4xOTcgMTY3NS4zNTksOTMxLjM1OUMxNjc0LjgzLDkzMS4wMzQgMTY3NC4zNDIsOTMwLjg3MSAxNjczLjg5NSw5MzAuODcxTDE2NzMuODk1LDkzMS4xMTVMMTY3My40MDYsOTMwLjg3MUwxNjcyLjY3NCw5MzAuODcxTDE2NzIuMTg2LDkzMS4xMTVDMTY3MS42OTcsOTMwLjM4MyAxNjcxLjQ1Myw5MjkuODEzIDE2NzEuNDUzLDkyOS40MDZDMTY3MS42MTYsOTI3LjM3MiAxNjcxLjY5Nyw5MjYuMTUxIDE2NzEuNjk3LDkyNS43NDRDMTY3MS42OTcsOTI0LjkzIDE2NzEuNTM1LDkyNC41MjMgMTY3MS4yMDksOTI0LjUyM0MxNjcxLjUzNSw5MjMuODcyIDE2NzEuNjk3LDkyMy4zMDMgMTY3MS42OTcsOTIyLjgxNEwxNjcxLjQ1Myw5MjIuODE0TDE2NzEuNjk3LDkyMi4zMjZDMTY3MS42OTcsOTIxLjc1NiAxNjcxLjYxNiw5MjEuMDI0IDE2NzEuNDUzLDkyMC4xMjlMMTY3MS42OTcsOTE4LjQyQzE2NzEuNTM1LDkxNi44NzQgMTY3MS40NTMsOTE1LjMyNyAxNjcxLjQ1Myw5MTMuNzgxTDE2NzEuNDUzLDkxMy41MzdDMTY3MS40NTMsOTEzLjM3NCAxNjcxLjM3Miw5MTMuMjkzIDE2NzEuMjA5LDkxMy4yOTNDMTY3MS41MzUsOTEyLjc2NCAxNjcxLjY5Nyw5MTIuMzU3IDE2NzEuNjk3LDkxMi4wNzJDMTY3MS4zNzIsOTExLjU0MyAxNjcxLjIwOSw5MTEuMTM2IDE2NzEuMjA5LDkxMC44NTJMMTY3MS40NTMsOTA3LjQzNEwxNjcxLjIwOSw5MDcuNDM0QzE2NzEuNTM1LDkwNi45MDUgMTY3MS42OTcsOTA2LjQxNiAxNjcxLjY5Nyw5MDUuOTY5TDE2NzEuNjk3LDkwMy43NzFDMTY3MS42OTcsOTAyLjk1OCAxNjcxLjUzNSw5MDIuNTUxIDE2NzEuMjA5LDkwMi41NTFMMTY3MS40NTMsOTAyLjA2MkMxNjcxLjQ1Myw5MDEuNDkzIDE2NzEuMzcyLDkwMC43NiAxNjcxLjIwOSw4OTkuODY1QzE2NzEuNjk3LDg5OS4wMTEgMTY3MS45NDEsODk4LjE5NyAxNjcxLjk0MSw4OTcuNDI0QzE2NzEuOTQxLDg5Ny4yNjEgMTY3MS44Niw4OTcuMTggMTY3MS42OTcsODk3LjE4TDE2NzEuOTQxLDg5Ni42OTFMMTY3MS45NDEsODk1Ljk1OUMxNjcxLjYxNiw4OTUuMzA4IDE2NzEuMzcyLDg5NC45ODIgMTY3MS4yMDksODk0Ljk4MkwxNjcxLjQ1Myw4OTQuNDk0TDE2NzEuNDUzLDg5My43NjJDMTY3MS40NTMsODkzLjU5OSAxNjcxLjM3Miw4OTMuNTE4IDE2NzEuMjA5LDg5My41MThDMTY3MS42OTcsODkyLjQ2IDE2NzEuOTQxLDg5MS43MjcgMTY3MS45NDEsODkxLjMyTDE2NzEuOTQxLDg5MS4wNzZDMTY3MS42MTYsODkwLjQyNSAxNjcxLjM3Miw4OTAuMSAxNjcxLjIwOSw4OTAuMUMxNjcxLjUzNSw4ODkuNTcxIDE2NzEuNjk3LDg4OS4wODIgMTY3MS42OTcsODg4LjYzNUwxNjcxLjY5Nyw4ODcuNjU4QzE2NzEuNjk3LDg4Ny4wODkgMTY3MS42MTYsODg2LjM1NiAxNjcxLjQ1Myw4ODUuNDYxQzE2NzEuNjE2LDg4NS4yMTcgMTY3MS42OTcsODg0LjcyOCAxNjcxLjY5Nyw4ODMuOTk2TDE2NzEuNDUzLDg4My45OTZMMTY3MS42OTcsODgzLjUwOEwxNjcxLjY5Nyw4ODMuMjY0QzE2NzEuNjk3LDg4Mi4xMjQgMTY3MS41MzUsODgxLjU1NSAxNjcxLjIwOSw4ODEuNTU1QzE2NzEuNTM1LDg4MC43NDEgMTY3MS43NzksODgwLjMzNCAxNjcxLjk0MSw4ODAuMzM0TDE2NzEuNjk3LDg3OS44NDZMMTY3MS42OTcsODc4LjEzN0MxNjcxLjY5Nyw4NzcuOTc0IDE2NzEuNTM1LDg3Ny4zMjMgMTY3MS4yMDksODc2LjE4NEMxNjcxLjMzMSw4NzUuMjA3IDE2NzEuNTc1LDg3NC43MTkgMTY3MS45NDEsODc0LjcxOUMxNjcxLjYxNiw4NzMuOTA1IDE2NzEuMzcyLDg3My40OTggMTY3MS4yMDksODczLjQ5OEMxNjcxLjUzNSw4NzIuNjQ0IDE2NzEuNjk3LDg3MS45OTIgMTY3MS42OTcsODcxLjU0NUMxNjcxLjUzNSw4NzEuMDU3IDE2NzEuMzcyLDg3MC44MTIgMTY3MS4yMDksODcwLjgxMkMxNjcxLjUzNSw4NzAuMjg0IDE2NzEuNjk3LDg2OS44NzcgMTY3MS42OTcsODY5LjU5MkwxNjcxLjQ1Myw4NjguNjE1TDE2NzEuNjk3LDg2OC4xMjdMMTY3MS4yMDksODY2LjkwNkMxNjcxLjMzMSw4NjYuMjU1IDE2NzEuNDk0LDg2NS45MyAxNjcxLjY5Nyw4NjUuOTNMMTY3MS40NTMsODY0Ljk1M0wxNjcxLjY5Nyw4NjIuNTEyQzE2NzEuNTM1LDg2Mi4wMjMgMTY3MS4zNzIsODYxLjc3OSAxNjcxLjIwOSw4NjEuNzc5TDE2NzEuNDUzLDg1OC44NUwxNjcxLjQ1Myw4NTUuNjc2QzE2NzEuNDUzLDg1NS4xMDYgMTY3MS41MzUsODU0LjM3NCAxNjcxLjY5Nyw4NTMuNDc4QzE2NzEuNTc1LDg1Mi44MjcgMTY3MS40MTIsODUyLjUwMiAxNjcxLjIwOSw4NTIuNTAyTDE2NzEuNjk3LDg1MS41MjVDMTY3MS4zNzIsODUwLjk5NiAxNjcxLjIwOSw4NTAuNTA4IDE2NzEuMjA5LDg1MC4wNjFMMTY3MS4yMDksODQ5LjgxNkwxNjcxLjY5Nyw4NDguMTA3TDE2NzEuMjA5LDg0Ny4xMzFDMTY3MS40NTMsODQ3LjEzMSAxNjcxLjk0MSw4NDYuMzk4IDE2NzIuNjc0LDg0NC45MzRMMTY3My4xNjIsODQ0LjkzNEwxNjc0LjM4Myw4NDUuMTc4QzE2NzUuMDM0LDg0NS4wNTYgMTY3NS4zNTksODQ0Ljg5MyAxNjc1LjM1OSw4NDQuNjg5WiIgc3R5bGU9ImZpbGw6cmdiKDEyOCwxMjgsMTI4KTtmaWxsLXJ1bGU6bm9uemVybzsiLz4KICAgICAgICAgICAgPHBhdGggZD0iTTE3MTEuNjc1LDg0NC42ODlDMTcxMi40NDgsODQ1LjAxNSAxNzEzLjc5MSw4NDUuMDk2IDE3MTUuNzA0LDg0NC45MzRDMTcxNi41MTcsODQ0LjkzNCAxNzE3LjczOCw4NDUuMDE1IDE3MTkuMzY2LDg0NS4xNzhMMTcxOS4zNjYsODQ0LjkzNEwxNzE5Ljg1NCw4NDUuMTc4QzE3MjAuNjY4LDg0NS4xNzggMTcyMS4wNzUsODQ1LjAxNSAxNzIxLjA3NSw4NDQuNjg5QzE3MjIuMDUxLDg0NS4wMTUgMTcyMy4yNzIsODQ1LjE3OCAxNzI0LjczNyw4NDUuMTc4QzE3MjUuMjI1LDg0NS4wMTUgMTcyNS40NjksODQ0Ljg1MiAxNzI1LjQ2OSw4NDQuNjg5QzE3MjUuOTk4LDg0NS4wMTUgMTcyNi40ODcsODQ1LjE3OCAxNzI2LjkzNCw4NDUuMTc4TDE3MjcuMTc4LDg0NS4xNzhMMTcyOC42NDMsODQ0LjkzNEMxNzI4LjkyOCw4NDUuMDk2IDE3MjkuMzM1LDg0NS4xNzggMTcyOS44NjQsODQ1LjE3OEwxNzMwLjg0LDg0NC42ODlDMTczMi4yMjQsODQ0Ljg1MiAxNzMzLjM2Myw4NDQuOTM0IDE3MzQuMjU4LDg0NC45MzRDMTczNC40MjEsODQ0LjkzNCAxNzM0LjUwMiw4NDQuODUyIDE3MzQuNTAyLDg0NC42ODlDMTczNS4xNTQsODQ1LjA1NiAxNzM2LjA0OSw4NDUuMjM5IDE3MzcuMTg4LDg0NS4yMzlMMTczOC4xNjUsODQ1LjIzOUMxNzM5LjYyOSw4NDUuMjM5IDE3NDAuMzYyLDg0NS4zIDE3NDAuMzYyLDg0NS40MjJDMTc0MS4xNzYsODQ1LjA5NiAxNzQxLjU4Myw4NDQuODUyIDE3NDEuNTgzLDg0NC42ODlMMTc0Mi4wNzEsODQ0LjkzNEwxNzQyLjgwMyw4NDQuOTM0QzE3NDIuOTY2LDg0NC45MzQgMTc0My4wNDcsODQ0Ljg1MiAxNzQzLjA0Nyw4NDQuNjg5QzE3NDMuNDU0LDg0NC42ODkgMTc0NC4xMDUsODQ1LjM0IDE3NDUuMDAxLDg0Ni42NDNDMTc0NC42NzUsODQ3LjE3MiAxNzQ0LjUxMiw4NDcuNTc4IDE3NDQuNTEyLDg0Ny44NjNDMTc0NC42NzUsODQ4LjM1MiAxNzQ0LjgzOCw4NDguNTk2IDE3NDUuMDAxLDg0OC41OTZDMTc0NC41MTIsODQ5LjQwOSAxNzQ0LjI2OCw4NTAuMDYxIDE3NDQuMjY4LDg1MC41NDlDMTc0NC4zMDksODUxLjIgMTc0NC40NzIsODUxLjUyNSAxNzQ0Ljc1Niw4NTEuNTI1QzE3NDQuNDMxLDg1Mi4wNTQgMTc0NC4yNjgsODUyLjU0MyAxNzQ0LjI2OCw4NTIuOTlDMTc0NC4yNjgsODUzLjgwNCAxNzQ0LjQzMSw4NTQuMjExIDE3NDQuNzU2LDg1NC4yMTFDMTc0NC40MzEsODU0LjY5OSAxNzQ0LjI2OCw4NTUuMjY5IDE3NDQuMjY4LDg1NS45MkMxNzQ0LjMwOSw4NTcuMjIyIDE3NDQuNDcyLDg1Ny44NzMgMTc0NC43NTYsODU3Ljg3M0wxNzQ0LjUxMiw4NTguMzYxTDE3NDQuNTEyLDg1OS4wOTRDMTc0NC41MTIsODU5LjI1NiAxNzQ0LjU5NCw4NTkuMzM4IDE3NDQuNzU2LDg1OS4zMzhMMTc0NC4yNjgsODYxLjA0N0MxNzQ0Ljc1Niw4NjEuODYxIDE3NDUuMDAxLDg2Mi42NzQgMTc0NS4wMDEsODYzLjQ4OEMxNzQ1LjAwMSw4NjMuOTc3IDE3NDQuNzU2LDg2NS4xMTYgMTc0NC4yNjgsODY2LjkwNkwxNzQ0LjI2OCw4NjcuMTVDMTc0NC4yNjgsODY3LjMxMyAxNzQ0LjM0OSw4NjcuMzk1IDE3NDQuNTEyLDg2Ny4zOTVDMTc0NC4zNDksODY3LjcyIDE3NDQuMjY4LDg2Ny45NjQgMTc0NC4yNjgsODY4LjEyN0MxNzQ0LjYzNCw4NjkuOTE3IDE3NDQuODc4LDg3MC44MTIgMTc0NS4wMDEsODcwLjgxMkwxNzQ0LjI2OCw4NzIuMDMzQzE3NDQuNTEyLDg3My45ODYgMTc0NC43NTYsODc0Ljk2MyAxNzQ1LjAwMSw4NzQuOTYzQzE3NDQuNjc1LDg3NS43NzcgMTc0NC41MTIsODc2LjQyOCAxNzQ0LjUxMiw4NzYuOTE2QzE3NDQuNTEyLDg3Ni45OTcgMTc0NC42NzUsODc3Ljg5MyAxNzQ1LjAwMSw4NzkuNjAyQzE3NDQuNjc1LDg4MC4xMzEgMTc0NC41MTIsODgwLjUzNyAxNzQ0LjUxMiw4ODAuODIyQzE3NDQuODM4LDg4MS4zNTEgMTc0NS4wMDEsODgxLjgzOSAxNzQ1LjAwMSw4ODIuMjg3QzE3NDQuNTEyLDg4My44MzMgMTc0NC4yNjgsODg0LjgxIDE3NDQuMjY4LDg4NS4yMTdMMTc0NC41MTIsODg1LjIxN0wxNzQ0LjI2OCw4ODUuNzA1TDE3NDQuMjY4LDg4Ni4xOTNDMTc0NC4zMDksODg3LjEyOSAxNzQ0LjU1Myw4ODguMDI0IDE3NDUuMDAxLDg4OC44NzlDMTc0NC42NzUsODg5LjUzIDE3NDQuNTEyLDg5MC40MjUgMTc0NC41MTIsODkxLjU2NEwxNzQ0LjUxMiw4OTMuNTE4QzE3NDQuNTEyLDg5My42OCAxNzQ0LjU5NCw4OTMuNzYyIDE3NDQuNzU2LDg5My43NjJMMTc0NC41MTIsODk0LjI1TDE3NDQuNTEyLDg5NC40OTRDMTc0NC41NTMsODk1LjMwOCAxNzQ0LjcxNiw4OTUuNzE1IDE3NDUuMDAxLDg5NS43MTVMMTc0NC43NTYsODk2LjIwM0wxNzQ0Ljc1Niw4OTcuOTEyQzE3NDQuNzU2LDg5OC4wNzUgMTc0NC44MzgsODk4LjE1NiAxNzQ1LjAwMSw4OTguMTU2TDE3NDQuNTEyLDg5OS4xMzNMMTc0NC43NTYsOTAwLjM1M0MxNzQ0LjQzMSw5MDIuNzk1IDE3NDQuMjY4LDkwNC41ODUgMTc0NC4yNjgsOTA1LjcyNUwxNzQ0LjUxMiw5MDUuNzI1TDE3NDQuMjY4LDkwNi4yMTNDMTc0NC4zOSw5MDYuODY0IDE3NDQuNTUzLDkwNy4xODkgMTc0NC43NTYsOTA3LjE4OUMxNzQ0LjQzMSw5MDcuNzE4IDE3NDQuMjY4LDkwOC4yMDcgMTc0NC4yNjgsOTA4LjY1NEMxNzQ0LjU5NCw5MDkuNDY4IDE3NDQuODM4LDkwOS44NzUgMTc0NS4wMDEsOTA5Ljg3NUMxNzQ0LjY3NSw5MTAuNDA0IDE3NDQuNTEyLDkxMC44OTIgMTc0NC41MTIsOTExLjM0TDE3NDQuNTEyLDkxMi44MDVDMTc0NC41MTIsOTEyLjk2NyAxNzQ0LjU5NCw5MTMuMDQ5IDE3NDQuNzU2LDkxMy4wNDlMMTc0NC41MTIsOTEzLjUzN0wxNzQ0LjUxMiw5MTQuNzU4QzE3NDQuNTEyLDkxNC45MjEgMTc0NC41OTQsOTE1LjAwMiAxNzQ0Ljc1Niw5MTUuMDAyTDE3NDQuNTEyLDkxNS40OUMxNzQ0LjU5NCw5MTcuMjgxIDE3NDQuNzU2LDkxOC4xNzYgMTc0NS4wMDEsOTE4LjE3NkwxNzQ0Ljc1Niw5MTguNjY0TDE3NDQuNzU2LDkxOS44ODVDMTc0NC43NTYsOTIwLjA0OCAxNzQ0LjgzOCw5MjAuMTI5IDE3NDUuMDAxLDkyMC4xMjlDMTc0NC42NzUsOTIwLjY1OCAxNzQ0LjUxMiw5MjEuMDY1IDE3NDQuNTEyLDkyMS4zNUMxNzQ0LjgzOCw5MjEuODc5IDE3NDUuMDAxLDkyMi4zNjcgMTc0NS4wMDEsOTIyLjgxNEMxNzQ1LjAwMSw5MjMuMTQgMTc0NC43NTYsOTIzLjcxIDE3NDQuMjY4LDkyNC41MjNDMTc0NC40NzIsOTI1LjY2MyAxNzQ0LjcxNiw5MjYuMjMyIDE3NDUuMDAxLDkyNi4yMzJMMTc0NC4yNjgsOTI4LjQzQzE3NDQuMzksOTI5LjA4MSAxNzQ0LjU1Myw5MjkuNDA2IDE3NDQuNzU2LDkyOS40MDZDMTc0NC43NTYsOTMwLjE3OSAxNzQzLjc4LDkzMC44MyAxNzQxLjgyNyw5MzEuMzU5TDE3MzcuOTIsOTMxLjExNUwxNzM1LjcyMyw5MzEuMTE1QzE3MzUuNTYsOTMxLjExNSAxNzM1LjQ3OSw5MzEuMTk3IDE3MzUuNDc5LDkzMS4zNTlDMTczNC45NSw5MzEuMDM0IDE3MzQuNDYyLDkzMC44NzEgMTczNC4wMTQsOTMwLjg3MUwxNzMzLjc3LDkzMC44NzFDMTczMy42MDcsOTMwLjg3MSAxNzMzLjUyNiw5MzAuOTUyIDE3MzMuNTI2LDkzMS4xMTVMMTczMy4wMzgsOTMwLjg3MUMxNzMyLjUwOSw5MzAuODcxIDE3MzIuMTAyLDkzMC45NTIgMTczMS44MTcsOTMxLjExNUwxNzMwLjM1Miw5MzAuODcxTDE3MjguODg3LDkzMC44NzFDMTcyOC41MjEsOTMwLjg3MSAxNzI4LjE5Niw5MzAuOTUyIDE3MjcuOTExLDkzMS4xMTVDMTcyNy42MjYsOTMwLjk1MiAxNzI3LjMsOTMwLjg3MSAxNzI2LjkzNCw5MzAuODcxTDE3MjUuNzEzLDkzMC44NzFDMTcyNS41NTEsOTMwLjg3MSAxNzI1LjQ2OSw5MzAuOTUyIDE3MjUuNDY5LDkzMS4xMTVDMTcyNS4xNDQsOTMwLjk1MiAxNzI0LjksOTMwLjg3MSAxNzI0LjczNyw5MzAuODcxQzE3MjQuMjA4LDkzMC44NzEgMTcyMi44MjQsOTMwLjc5IDE3MjAuNTg2LDkzMC42MjdMMTcyMC41ODYsOTMwLjg3MUwxNzIwLjA5OCw5MzAuNjI3QzE3MTksOTMwLjc5IDE3MTguNDMsOTMxLjAzNCAxNzE4LjM4OSw5MzEuMzU5QzE3MTcuODYsOTMxLjAzNCAxNzE3LjM3Miw5MzAuODcxIDE3MTYuOTI0LDkzMC44NzFMMTcxMi42NTIsOTMwLjYyN0MxNzEyLjAwMSw5MzAuOTUyIDE3MTEuNjc1LDkzMS4xOTcgMTcxMS42NzUsOTMxLjM1OUMxNzExLjE0Niw5MzEuMDM0IDE3MTAuNjU4LDkzMC44NzEgMTcxMC4yMSw5MzAuODcxTDE3MTAuMjEsOTMxLjExNUwxNzA5LjcyMiw5MzAuODcxTDE3MDguOTksOTMwLjg3MUwxNzA4LjUwMiw5MzEuMTE1QzE3MDguMDEzLDkzMC4zODMgMTcwNy43NjksOTI5LjgxMyAxNzA3Ljc2OSw5MjkuNDA2QzE3MDcuOTMyLDkyNy4zNzIgMTcwOC4wMTMsOTI2LjE1MSAxNzA4LjAxMyw5MjUuNzQ0QzE3MDguMDEzLDkyNC45MyAxNzA3Ljg1LDkyNC41MjMgMTcwNy41MjUsOTI0LjUyM0MxNzA3Ljg1LDkyMy44NzIgMTcwOC4wMTMsOTIzLjMwMyAxNzA4LjAxMyw5MjIuODE0TDE3MDcuNzY5LDkyMi44MTRMMTcwOC4wMTMsOTIyLjMyNkMxNzA4LjAxMyw5MjEuNzU2IDE3MDcuOTMyLDkyMS4wMjQgMTcwNy43NjksOTIwLjEyOUwxNzA4LjAxMyw5MTguNDJDMTcwNy44NSw5MTYuODc0IDE3MDcuNzY5LDkxNS4zMjcgMTcwNy43NjksOTEzLjc4MUwxNzA3Ljc2OSw5MTMuNTM3QzE3MDcuNzY5LDkxMy4zNzQgMTcwNy42ODgsOTEzLjI5MyAxNzA3LjUyNSw5MTMuMjkzQzE3MDcuODUsOTEyLjc2NCAxNzA4LjAxMyw5MTIuMzU3IDE3MDguMDEzLDkxMi4wNzJDMTcwNy42ODgsOTExLjU0MyAxNzA3LjUyNSw5MTEuMTM2IDE3MDcuNTI1LDkxMC44NTJMMTcwNy43NjksOTA3LjQzNEwxNzA3LjUyNSw5MDcuNDM0QzE3MDcuODUsOTA2LjkwNSAxNzA4LjAxMyw5MDYuNDE2IDE3MDguMDEzLDkwNS45NjlMMTcwOC4wMTMsOTAzLjc3MUMxNzA4LjAxMyw5MDIuOTU4IDE3MDcuODUsOTAyLjU1MSAxNzA3LjUyNSw5MDIuNTUxTDE3MDcuNzY5LDkwMi4wNjJDMTcwNy43NjksOTAxLjQ5MyAxNzA3LjY4OCw5MDAuNzYgMTcwNy41MjUsODk5Ljg2NUMxNzA4LjAxMyw4OTkuMDExIDE3MDguMjU3LDg5OC4xOTcgMTcwOC4yNTcsODk3LjQyNEMxNzA4LjI1Nyw4OTcuMjYxIDE3MDguMTc2LDg5Ny4xOCAxNzA4LjAxMyw4OTcuMThMMTcwOC4yNTcsODk2LjY5MUwxNzA4LjI1Nyw4OTUuOTU5QzE3MDcuOTMyLDg5NS4zMDggMTcwNy42ODgsODk0Ljk4MiAxNzA3LjUyNSw4OTQuOTgyTDE3MDcuNzY5LDg5NC40OTRMMTcwNy43NjksODkzLjc2MkMxNzA3Ljc2OSw4OTMuNTk5IDE3MDcuNjg4LDg5My41MTggMTcwNy41MjUsODkzLjUxOEMxNzA4LjAxMyw4OTIuNDYgMTcwOC4yNTcsODkxLjcyNyAxNzA4LjI1Nyw4OTEuMzJMMTcwOC4yNTcsODkxLjA3NkMxNzA3LjkzMiw4OTAuNDI1IDE3MDcuNjg4LDg5MC4xIDE3MDcuNTI1LDg5MC4xQzE3MDcuODUsODg5LjU3MSAxNzA4LjAxMyw4ODkuMDgyIDE3MDguMDEzLDg4OC42MzVMMTcwOC4wMTMsODg3LjY1OEMxNzA4LjAxMyw4ODcuMDg5IDE3MDcuOTMyLDg4Ni4zNTYgMTcwNy43NjksODg1LjQ2MUMxNzA3LjkzMiw4ODUuMjE3IDE3MDguMDEzLDg4NC43MjggMTcwOC4wMTMsODgzLjk5NkwxNzA3Ljc2OSw4ODMuOTk2TDE3MDguMDEzLDg4My41MDhMMTcwOC4wMTMsODgzLjI2NEMxNzA4LjAxMyw4ODIuMTI0IDE3MDcuODUsODgxLjU1NSAxNzA3LjUyNSw4ODEuNTU1QzE3MDcuODUsODgwLjc0MSAxNzA4LjA5NSw4ODAuMzM0IDE3MDguMjU3LDg4MC4zMzRMMTcwOC4wMTMsODc5Ljg0NkwxNzA4LjAxMyw4NzguMTM3QzE3MDguMDEzLDg3Ny45NzQgMTcwNy44NSw4NzcuMzIzIDE3MDcuNTI1LDg3Ni4xODRDMTcwNy42NDcsODc1LjIwNyAxNzA3Ljg5MSw4NzQuNzE5IDE3MDguMjU3LDg3NC43MTlDMTcwNy45MzIsODczLjkwNSAxNzA3LjY4OCw4NzMuNDk4IDE3MDcuNTI1LDg3My40OThDMTcwNy44NSw4NzIuNjQ0IDE3MDguMDEzLDg3MS45OTIgMTcwOC4wMTMsODcxLjU0NUMxNzA3Ljg1LDg3MS4wNTcgMTcwNy42ODgsODcwLjgxMiAxNzA3LjUyNSw4NzAuODEyQzE3MDcuODUsODcwLjI4NCAxNzA4LjAxMyw4NjkuODc3IDE3MDguMDEzLDg2OS41OTJMMTcwNy43NjksODY4LjYxNUwxNzA4LjAxMyw4NjguMTI3TDE3MDcuNTI1LDg2Ni45MDZDMTcwNy42NDcsODY2LjI1NSAxNzA3LjgxLDg2NS45MyAxNzA4LjAxMyw4NjUuOTNMMTcwNy43NjksODY0Ljk1M0wxNzA4LjAxMyw4NjIuNTEyQzE3MDcuODUsODYyLjAyMyAxNzA3LjY4OCw4NjEuNzc5IDE3MDcuNTI1LDg2MS43NzlMMTcwNy43NjksODU4Ljg1TDE3MDcuNzY5LDg1NS42NzZDMTcwNy43NjksODU1LjEwNiAxNzA3Ljg1LDg1NC4zNzQgMTcwOC4wMTMsODUzLjQ3OEMxNzA3Ljg5MSw4NTIuODI3IDE3MDcuNzI4LDg1Mi41MDIgMTcwNy41MjUsODUyLjUwMkwxNzA4LjAxMyw4NTEuNTI1QzE3MDcuNjg4LDg1MC45OTYgMTcwNy41MjUsODUwLjUwOCAxNzA3LjUyNSw4NTAuMDYxTDE3MDcuNTI1LDg0OS44MTZMMTcwOC4wMTMsODQ4LjEwN0wxNzA3LjUyNSw4NDcuMTMxQzE3MDcuNzY5LDg0Ny4xMzEgMTcwOC4yNTcsODQ2LjM5OCAxNzA4Ljk5LDg0NC45MzRMMTcwOS40NzgsODQ0LjkzNEwxNzEwLjY5OSw4NDUuMTc4QzE3MTEuMzUsODQ1LjA1NiAxNzExLjY3NSw4NDQuODkzIDE3MTEuNjc1LDg0NC42ODlaTTE3MjYuMzI0LDg1MC4zMDVDMTcyNS40MjksODUwLjE0MiAxNzI0Ljc3OCw4NTAuMDYxIDE3MjQuMzcxLDg1MC4wNjFDMTcyNC4zNzEsODUwLjY3MSAxNzIzLjMxMyw4NTEuMDc4IDE3MjEuMTk3LDg1MS4yODFDMTcyMS4xOTcsODUyLjA1NCAxNzIwLjM4Myw4NTIuODY4IDE3MTguNzU1LDg1My43MjNMMTcxOC4wMjMsODU5LjA5NEwxNzE4LjI2Nyw4NjAuMDdDMTcxOC4xMDQsODYwLjcyMSAxNzE4LjAyMyw4NjEuMjkxIDE3MTguMDIzLDg2MS43NzlDMTcxOC4xODYsODYyLjI2OCAxNzE4LjM0OSw4NjIuNTEyIDE3MTguNTExLDg2Mi41MTJDMTcxOC4wMjMsODYzLjMyNSAxNzE3Ljc3OSw4NjMuOTc3IDE3MTcuNzc5LDg2NC40NjVDMTcxOC4yNjcsODY2LjAxMSAxNzE4LjUxMSw4NjcuMDY5IDE3MTguNTExLDg2Ny42MzlDMTcxOC4xODYsODY4LjI0OSAxNzE4LjAyMyw4NjguOSAxNzE4LjAyMyw4NjkuNTkyTDE3MTguMDIzLDg3My4yNTRMMTcxOC41MTEsODczLjk4NkwxNzE4LjUxMSw4NzQuOTYzTDE3MTguMDIzLDg3NS42OTVMMTcxOC4wMjMsODc2LjY3MkwxNzE4LjI2Nyw4NzguMTM3QzE3MTcuOTQyLDg3OC42NjYgMTcxNy43NzksODc5LjE1NCAxNzE3Ljc3OSw4NzkuNjAyTDE3MTguNTExLDg4MC41NzhMMTcxNy43NzksODgzLjUwOEMxNzE3Ljc3OSw4ODMuODc0IDE3MTguMDIzLDg4NC4zNjIgMTcxOC41MTEsODg0Ljk3M0wxNzE4LjUxMSw4ODUuMjE3QzE3MTguMDIzLDg4NS44MjcgMTcxNy43NzksODg2LjM5NyAxNzE3Ljc3OSw4ODYuOTI2TDE3MTguMjY3LDg4Ny42NThDMTcxOC4xMDQsODg4LjU1MyAxNzE4LjAyMyw4ODkuMjA0IDE3MTguMDIzLDg4OS42MTFDMTcxOC4zNDksODkwLjE0IDE3MTguNTExLDg5MC42MjkgMTcxOC41MTEsODkxLjA3NkMxNzE4LjI2Nyw4OTEuMDc2IDE3MTguMDIzLDg5MS4zMiAxNzE3Ljc3OSw4OTEuODA5QzE3MTcuNzc5LDg5Mi45NDggMTcxOC4wMjMsODkzLjg0MyAxNzE4LjUxMSw4OTQuNDk0TDE3MTguNTExLDg5NS45NTlDMTcxOC41MTEsODk2LjA4MSAxNzE4LjM0OSw4OTcuNzA5IDE3MTguMDIzLDkwMC44NDJDMTcxOC4xODYsOTAxLjMzIDE3MTguMzQ5LDkwMS41NzQgMTcxOC41MTEsOTAxLjU3NEMxNzE4LjE4Niw5MDMuMzY1IDE3MTguMDIzLDkwNC42NjcgMTcxOC4wMjMsOTA1LjQ4QzE3MTguMzQ5LDkwNi4wMDkgMTcxOC41MTEsOTA2LjQ5OCAxNzE4LjUxMSw5MDYuOTQ1TDE3MTguNTExLDkwOC44OThDMTcxOC4xNDUsOTA5LjM0NiAxNzE3LjkwMSw5MTAuMTYgMTcxNy43NzksOTExLjM0QzE3MTcuOTQyLDkxMi45NjcgMTcxOC4yNjcsOTE0LjE4OCAxNzE4Ljc1NSw5MTUuMDAyQzE3MTguMjY3LDkxNS43MzQgMTcxOC4wMjMsOTE2LjIyMyAxNzE4LjAyMyw5MTYuNDY3QzE3MTguMDIzLDkyMS4xNDYgMTcxOS45NzYsOTIzLjkxMyAxNzIzLjg4Miw5MjQuNzY4TDE3MjYuMDgsOTI1LjI1NkMxNzI2LjM2NCw5MjUuMjU2IDE3MjYuNzcxLDkyNS4wOTMgMTcyNy4zLDkyNC43NjhDMTcyNy40MjIsOTI0Ljc2OCAxNzI3LjkxMSw5MjQuODQ5IDE3MjguNzY1LDkyNS4wMTJMMTcyOS45ODYsOTI0Ljc2OEMxNzMwLjU1Niw5MjQuNzY4IDE3MzEuNDMsOTI0LjcwNyAxNzMyLjYxLDkyNC41ODRDMTczMy43OSw5MjQuNDYyIDE3MzQuNTQzLDkyMi44OTYgMTczNC44NjksOTE5Ljg4NUMxNzM0LjcwNiw5MTguMzM5IDE3MzQuNjI1LDkxNi43OTIgMTczNC42MjUsOTE1LjI0NkwxNzM0LjYyNSw5MTUuMDAyQzE3MzQuNjI1LDkxNC44MzkgMTczNC41NDMsOTE0Ljc1OCAxNzM0LjM4LDkxNC43NThDMTczNC43MDYsOTE0LjIyOSAxNzM0Ljg2OSw5MTMuODIyIDE3MzQuODY5LDkxMy41MzdDMTczNC41ODQsOTEzLjA4OSAxNzM0LjM0LDkxMi4wMzIgMTczNC4xMzYsOTEwLjM2M0MxNzM0LjI5OSw5MDkuNzEyIDE3MzQuMzgsOTA5LjE0MyAxNzM0LjM4LDkwOC42NTRDMTczNC4zOCw5MDguMzY5IDE3MzQuMjE4LDkwNy45NjMgMTczMy44OTIsOTA3LjQzNEMxNzM0LjA5Niw5MDMuMjAyIDE3MzQuMzQsOTAxLjA4NiAxNzM0LjYyNSw5MDEuMDg2TDE3MzQuMzgsODk5LjM3N0wxNzM0LjM4LDg5Mi43ODVDMTczNC4zOCw4OTIuNjIyIDE3MzQuMjk5LDg5Mi41NDEgMTczNC4xMzYsODkyLjU0MUMxNzM0LjEzNiw4OTIuMzc4IDE3MzQuMjE4LDg5Mi4yOTcgMTczNC4zOCw4OTIuMjk3QzE3MzQuMzgsODkyLjAxMiAxNzM0LjI5OSw4OTEuMDM1IDE3MzQuMTM2LDg4OS4zNjdDMTczNC4xMzYsODg5LjEyMyAxNzM0LjIxOCw4ODcuOTg0IDE3MzQuMzgsODg1Ljk0OUwxNzM0LjEzNiw4ODUuNDYxQzE3MzQuMjk5LDg4NS4xMzUgMTczNC4zOCw4ODQuODkxIDE3MzQuMzgsODg0LjcyOEMxNzM0LjM4LDg4NC42MDYgMTczNC4yOTksODg0LjExOCAxNzM0LjEzNiw4ODMuMjY0QzE3MzQuNDYyLDg4Mi43MzUgMTczNC42MjUsODgyLjI0NiAxNzM0LjYyNSw4ODEuNzk5QzE3MzQuNjI1LDg4MC45ODUgMTczNC40NjIsODgwLjU3OCAxNzM0LjEzNiw4ODAuNTc4TDE3MzQuMzgsODc4LjEzN0wxNzM0LjM4LDg3NS45MzlDMTczNC4zOCw4NzUuMTI2IDE3MzQuMjE4LDg3NC43MTkgMTczMy44OTIsODc0LjcxOUMxNzM0LjIxOCw4NzMuMzM1IDE3MzQuMzgsODcyLjExNSAxNzM0LjM4LDg3MS4wNTdMMTczNC4xMzYsODcxLjA1N0wxNzM0LjM4LDg3MC41NjhMMTczNC4zOCw4NjguMzcxQzE3MzQuMzgsODY4LjIwOCAxNzM0LjI5OSw4NjguMTI3IDE3MzQuMTM2LDg2OC4xMjdMMTczNC4zOCw4NjcuNjM5TDE3MzQuMzgsODY2LjY2MkMxNzM0LjM4LDg2Ni40OTkgMTczNC4yOTksODY2LjQxOCAxNzM0LjEzNiw4NjYuNDE4TDE3MzQuMzgsODY1LjkzQzE3MzQuMzgsODY1LjY0NSAxNzM0LjI5OSw4NjQuNjY4IDE3MzQuMTM2LDg2M0MxNzM0LjEzNiw4NjIuODc4IDE3MzQuMjE4LDg2Mi4zOSAxNzM0LjM4LDg2MS41MzVMMTczNC4xMzYsODYwLjU1OUwxNzM0LjM4LDg1OS4zMzhMMTczNC4xMzYsODU4LjM2MUwxNzM0LjM4LDg1Ny4zODVDMTczNC4zOCw4NTUuNTk0IDE3MzMuODkyLDg1NC4zNzQgMTczMi45MTYsODUzLjcyM0MxNzMwLjY3OCw4NTEuMTE4IDE3MjguODA2LDg0OS44MTYgMTcyNy4zLDg0OS44MTZMMTcyNy4wNTYsODQ5LjgxNkwxNzI2LjMyNCw4NTAuMzA1WiIgc3R5bGU9ImZpbGw6cmdiKDEyOCwxMjgsMTI4KTtmaWxsLXJ1bGU6bm9uemVybzsiLz4KICAgICAgICAgICAgPHBhdGggZD0iTTE3NDYuNDA0LDg0NC42ODlDMTc0Ny4xNzcsODQ1LjAxNSAxNzQ4LjE1NCw4NDUuMTc4IDE3NDkuMzM0LDg0NS4xNzhDMTc0OS41MzcsODQ1LjE3OCAxNzUwLjM1MSw4NDUuMDk2IDE3NTEuNzc1LDg0NC45MzRDMTc1Mi40MjYsODQ1LjA1NiAxNzUyLjc1Miw4NDUuMjE4IDE3NTIuNzUyLDg0NS40MjJDMTc1My44OTEsODQ1LjI1OSAxNzU0LjYyNCw4NDUuMDk2IDE3NTQuOTQ5LDg0NC45MzRMMTc1Ni42NTgsODQ1LjE3OEMxNzU3LjA2NSw4NDUuMTc4IDE3NTcuNzE2LDg0NS4wOTYgMTc1OC42MTEsODQ0LjkzNEMxNzU5LjQ2Niw4NDUuMDk2IDE3NjAuMjgsODQ1LjE3OCAxNzYxLjA1Myw4NDUuMTc4QzE3NjIuMzU1LDg0NS4xNzggMTc2My4wMDYsODQ1LjAxNSAxNzYzLjAwNiw4NDQuNjg5QzE3NjMuNjE2LDg0NS4wMTUgMTc2NC4zNDksODQ1LjE3OCAxNzY1LjIwMyw4NDUuMTc4TDE3NjUuNjkxLDg0NC45MzRMMTc2Ni4xOCw4NDUuMTc4QzE3NjYuODMxLDg0NS4wNTYgMTc2Ny4xNTYsODQ0Ljg5MyAxNzY3LjE1Niw4NDQuNjg5TDE3NjguMzc3LDg0NC45MzRMMTc2OS4zNTQsODQ0LjkzNEMxNzcwLjE2Nyw4NDQuOTM0IDE3NzEuMzg4LDg0NS4wMTUgMTc3My4wMTYsODQ1LjE3OEwxNzczLjAxNiw4NDQuOTM0TDE3NzMuNTA0LDg0NS4xNzhDMTc3NC4zMTgsODQ1LjE3OCAxNzc0LjcyNSw4NDUuMDE1IDE3NzQuNzI1LDg0NC42ODlDMTc3NS43MDEsODQ1LjAxNSAxNzc2LjkyMiw4NDUuMTc4IDE3NzguMzg3LDg0NS4xNzhDMTc3OC44NzUsODQ1LjAxNSAxNzc5LjExOSw4NDQuODUyIDE3NzkuMTE5LDg0NC42ODlDMTc3OS42NDgsODQ1LjAxNSAxNzgwLjEzNiw4NDUuMTc4IDE3ODAuNTg0LDg0NS4xNzhMMTc4MC44MjgsODQ1LjE3OEwxNzgyLjI5Myw4NDQuOTM0QzE3ODIuNTc4LDg0NS4wOTYgMTc4Mi45ODUsODQ1LjE3OCAxNzgzLjUxNCw4NDUuMTc4TDE3ODQuNDksODQ0LjY4OUMxNzg1Ljg3NCw4NDQuODUyIDE3ODcuMDEzLDg0NC45MzQgMTc4Ny45MDgsODQ0LjkzNEMxNzg4LjA3MSw4NDQuOTM0IDE3ODguMTUyLDg0NC44NTIgMTc4OC4xNTIsODQ0LjY4OUMxNzg4LjgwMyw4NDUuMDE1IDE3ODkuNjk5LDg0NS4xNzggMTc5MC44MzgsODQ1LjE3OEwxNzkxLjgxNSw4NDUuMTc4QzE3OTEuOTc3LDg0NS4xNzggMTc5Mi4wNTksODQ1LjA5NiAxNzkyLjA1OSw4NDQuOTM0TDE3OTIuNTQ3LDg0NS4xNzhMMTc5NC43NDQsODQ1LjE3OEMxNzk1LjU1OCw4NDUuMTc4IDE3OTUuOTY1LDg0NS4wMTUgMTc5NS45NjUsODQ0LjY4OUwxNzk2Ljk0MSw4NDUuMTc4QzE3OTguMjQ0LDg0NS4wNTYgMTc5OC44OTUsODQ0Ljg5MyAxNzk4Ljg5NSw4NDQuNjg5QzE3OTkuNjI3LDg0NS4wMTUgMTgwMC40NDEsODQ1LjE3OCAxODAxLjMzNiw4NDUuMTc4TDE4MDEuMzM2LDg0NC45MzRMMTgwMS44MjQsODQ1LjE3OEwxODAyLjU1Nyw4NDUuMTc4QzE4MDIuNzE5LDg0NS4xNzggMTgwMi44MDEsODQ1LjA5NiAxODAyLjgwMSw4NDQuOTM0TDE4MDMuMjg5LDg0NS4xNzhMMTgwNC41MSw4NDUuMTc4QzE4MDUuMzI0LDg0NS4xNzggMTgwNS43MzEsODQ1LjAxNSAxODA1LjczMSw4NDQuNjg5QzE4MDYuMjU5LDg0NS4wMTUgMTgwNi43NDgsODQ1LjE3OCAxODA3LjE5NSw4NDUuMTc4TDE4MDcuOTI4LDg0NS4xNzhDMTgwOC43NDIsODQ1LjE3OCAxODA5LjE0OCw4NDUuMDE1IDE4MDkuMTQ4LDg0NC42ODlDMTgxMS4yNjQsODQ1LjA1NiAxODEyLjMyMiw4NDUuMyAxODEyLjMyMiw4NDUuNDIyQzE4MTMuMTM2LDg0NS4wOTYgMTgxMy41NDMsODQ0Ljg1MiAxODEzLjU0Myw4NDQuNjg5TDE4MTQuMDMxLDg0NC45MzRMMTgxNC43NjQsODQ0LjkzNEMxODE0LjkyNiw4NDQuOTM0IDE4MTUuMDA4LDg0NC44NTIgMTgxNS4wMDgsODQ0LjY4OUMxODE1LjQxNSw4NDQuNjg5IDE4MTYuMDY2LDg0NS4zNCAxODE2Ljk2MSw4NDYuNjQzQzE4MTYuNjM1LDg0Ny4xNzIgMTgxNi40NzMsODQ3LjU3OCAxODE2LjQ3Myw4NDcuODYzQzE4MTYuNjM1LDg0OC4zNTIgMTgxNi43OTgsODQ4LjU5NiAxODE2Ljk2MSw4NDguNTk2QzE4MTYuNDczLDg0OS40MDkgMTgxNi4yMjksODUwLjA2MSAxODE2LjIyOSw4NTAuNTQ5QzE4MTYuMjY5LDg1MS4yIDE4MTYuNDMyLDg1MS41MjUgMTgxNi43MTcsODUxLjUyNUMxODE2LjM5MSw4NTIuMDU0IDE4MTYuMjI5LDg1Mi41NDMgMTgxNi4yMjksODUyLjk5QzE4MTYuMjI5LDg1My44MDQgMTgxNi4zOTEsODU0LjIxMSAxODE2LjcxNyw4NTQuMjExQzE4MTYuMzkxLDg1NC42OTkgMTgxNi4yMjksODU1LjI2OSAxODE2LjIyOSw4NTUuOTJDMTgxNi4yNjksODU3LjIyMiAxODE2LjQzMiw4NTcuODczIDE4MTYuNzE3LDg1Ny44NzNMMTgxNi40NzMsODU4LjM2MUwxODE2LjQ3Myw4NTkuMDk0QzE4MTYuNDczLDg1OS4yNTYgMTgxNi41NTQsODU5LjMzOCAxODE2LjcxNyw4NTkuMzM4TDE4MTYuMjI5LDg2MS4wNDdDMTgxNi43MTcsODYxLjg2MSAxODE2Ljk2MSw4NjIuNjc0IDE4MTYuOTYxLDg2My40ODhDMTgxNi45NjEsODYzLjk3NyAxODE2LjcxNyw4NjUuMTE2IDE4MTYuMjI5LDg2Ni45MDZMMTgxNi4yMjksODY3LjE1QzE4MTYuMjI5LDg2Ny4zMTMgMTgxNi4zMSw4NjcuMzk1IDE4MTYuNDczLDg2Ny4zOTVDMTgxNi4zMSw4NjcuNzIgMTgxNi4yMjksODY3Ljk2NCAxODE2LjIyOSw4NjguMTI3QzE4MTYuNTk1LDg2OS45MTcgMTgxNi44MzksODcwLjgxMiAxODE2Ljk2MSw4NzAuODEyTDE4MTYuMjI5LDg3Mi4wMzNDMTgxNi40NzMsODczLjk4NiAxODE2LjcxNyw4NzQuOTYzIDE4MTYuOTYxLDg3NC45NjNDMTgxNi42MzUsODc1Ljc3NyAxODE2LjQ3Myw4NzYuNDI4IDE4MTYuNDczLDg3Ni45MTZDMTgxNi40NzMsODc2Ljk5NyAxODE2LjYzNSw4NzcuODkzIDE4MTYuOTYxLDg3OS42MDJDMTgxNi42MzUsODgwLjEzMSAxODE2LjQ3Myw4ODAuNTM3IDE4MTYuNDczLDg4MC44MjJDMTgxNi43OTgsODgxLjM1MSAxODE2Ljk2MSw4ODEuODM5IDE4MTYuOTYxLDg4Mi4yODdDMTgxNi40NzMsODgzLjgzMyAxODE2LjIyOSw4ODQuODEgMTgxNi4yMjksODg1LjIxN0wxODE2LjQ3Myw4ODUuMjE3TDE4MTYuMjI5LDg4NS43MDVMMTgxNi4yMjksODg2LjE5M0MxODE2LjI2OSw4ODcuMTI5IDE4MTYuNTEzLDg4OC4wMjQgMTgxNi45NjEsODg4Ljg3OUMxODE2LjYzNSw4ODkuNTMgMTgxNi40NzMsODkwLjQyNSAxODE2LjQ3Myw4OTEuNTY0TDE4MTYuNDczLDg5My41MThDMTgxNi40NzMsODkzLjY4IDE4MTYuNTU0LDg5My43NjIgMTgxNi43MTcsODkzLjc2MkwxODE2LjQ3Myw4OTQuMjVMMTgxNi40NzMsODk0LjQ5NEMxODE2LjUxMyw4OTUuMzA4IDE4MTYuNjc2LDg5NS43MTUgMTgxNi45NjEsODk1LjcxNUwxODE2LjcxNyw4OTYuMjAzTDE4MTYuNzE3LDg5Ny45MTJDMTgxNi43MTcsODk4LjA3NSAxODE2Ljc5OCw4OTguMTU2IDE4MTYuOTYxLDg5OC4xNTZMMTgxNi40NzMsODk5LjEzM0wxODE2LjcxNyw5MDAuMzUzQzE4MTYuMzkxLDkwMi43OTUgMTgxNi4yMjksOTA0LjU4NSAxODE2LjIyOSw5MDUuNzI1TDE4MTYuNDczLDkwNS43MjVMMTgxNi4yMjksOTA2LjIxM0MxODE2LjM1MSw5MDYuODY0IDE4MTYuNTEzLDkwNy4xODkgMTgxNi43MTcsOTA3LjE4OUMxODE2LjM5MSw5MDcuNzE4IDE4MTYuMjI5LDkwOC4yMDcgMTgxNi4yMjksOTA4LjY1NEMxODE2LjU1NCw5MDkuNDY4IDE4MTYuNzk4LDkwOS44NzUgMTgxNi45NjEsOTA5Ljg3NUMxODE2LjYzNSw5MTAuNDA0IDE4MTYuNDczLDkxMC44OTIgMTgxNi40NzMsOTExLjM0TDE4MTYuNDczLDkxMi44MDVDMTgxNi40NzMsOTEyLjk2NyAxODE2LjU1NCw5MTMuMDQ5IDE4MTYuNzE3LDkxMy4wNDlMMTgxNi40NzMsOTEzLjUzN0wxODE2LjQ3Myw5MTQuNzU4QzE4MTYuNDczLDkxNC45MjEgMTgxNi41NTQsOTE1LjAwMiAxODE2LjcxNyw5MTUuMDAyTDE4MTYuNDczLDkxNS40OUMxODE2LjU1NCw5MTcuMjgxIDE4MTYuNzE3LDkxOC4xNzYgMTgxNi45NjEsOTE4LjE3NkwxODE2LjcxNyw5MTguNjY0TDE4MTYuNzE3LDkxOS44ODVDMTgxNi43MTcsOTIwLjA0OCAxODE2Ljc5OCw5MjAuMTI5IDE4MTYuOTYxLDkyMC4xMjlDMTgxNi42MzUsOTIwLjY1OCAxODE2LjQ3Myw5MjEuMDY1IDE4MTYuNDczLDkyMS4zNUMxODE2Ljc5OCw5MjEuODc5IDE4MTYuOTYxLDkyMi4zNjcgMTgxNi45NjEsOTIyLjgxNEMxODE2Ljk2MSw5MjMuMTQgMTgxNi43MTcsOTIzLjcxIDE4MTYuMjI5LDkyNC41MjNDMTgxNi40MzIsOTI1LjY2MyAxODE2LjY3Niw5MjYuMjMyIDE4MTYuOTYxLDkyNi4yMzJMMTgxNi4yMjksOTI4LjQzQzE4MTYuMzUxLDkyOS4wODEgMTgxNi41MTMsOTI5LjQwNiAxODE2LjcxNyw5MjkuNDA2QzE4MTYuNzE3LDkzMC4xNzkgMTgxNS43NCw5MzAuODMgMTgxMy43ODcsOTMxLjM1OUwxODEwLjM2OSw5MzAuNjI3QzE4MDkuMDY3LDkzMC43OSAxODA4LjQxNiw5MzEuMDM0IDE4MDguNDE2LDkzMS4zNTlDMTgwNy44ODcsOTMxLjAzNCAxODA3LjM5OSw5MzAuODcxIDE4MDYuOTUxLDkzMC44NzFDMTgwNi43ODgsOTMwLjg3MSAxODA2LjcwNyw5MzAuOTUyIDE4MDYuNzA3LDkzMS4xMTVMMTgwNS43MzEsOTMwLjYyN0MxODA0Ljc1NCw5MzAuNzQ5IDE4MDQuMjY2LDkzMC45MTIgMTgwNC4yNjYsOTMxLjExNUwxODAzLjc3Nyw5MzAuODcxTDE4MDMuNTMzLDkzMC44NzFDMTgwMi43MTksOTMwLjkxMiAxODAyLjMxMyw5MzEuMDc1IDE4MDIuMzEzLDkzMS4zNTlDMTgwMS43ODQsOTMxLjAzNCAxODAxLjI5NSw5MzAuODcxIDE4MDAuODQ4LDkzMC44NzFDMTgwMC42ODUsOTMwLjg3MSAxODAwLjYwNCw5MzAuOTUyIDE4MDAuNjA0LDkzMS4xMTVDMTc5OS43OSw5MzAuNzkgMTc5OS4xMzksOTMwLjYyNyAxNzk4LjY1LDkzMC42MjdMMTc5Ny42NzQsOTMxLjExNUwxNzk1LjQ3Nyw5MzAuODcxTDE3OTQuMjU2LDkzMS4xMTVMMTc5Mi43OTEsOTMwLjg3MUMxNzkyLjMwMyw5MzEuMDM0IDE3OTIuMDU5LDkzMS4xOTcgMTc5Mi4wNTksOTMxLjM1OUwxNzkxLjU3LDkzMS4xMTVMMTc4OS4zNzMsOTMxLjExNUMxNzg5LjIxLDkzMS4xMTUgMTc4OS4xMjksOTMxLjE5NyAxNzg5LjEyOSw5MzEuMzU5QzE3ODguNiw5MzEuMDM0IDE3ODguMTEyLDkzMC44NzEgMTc4Ny42NjQsOTMwLjg3MUwxNzg3LjQyLDkzMC44NzFDMTc4Ny4yNTcsOTMwLjg3MSAxNzg3LjE3Niw5MzAuOTUyIDE3ODcuMTc2LDkzMS4xMTVMMTc4Ni42ODgsOTMwLjg3MUMxNzg2LjE1OSw5MzAuODcxIDE3ODUuNzUyLDkzMC45NTIgMTc4NS40NjcsOTMxLjExNUwxNzg0LjAwMiw5MzAuODcxTDE3ODIuNTM3LDkzMC44NzFDMTc4Mi4xNzEsOTMwLjg3MSAxNzgxLjg0NSw5MzAuOTUyIDE3ODEuNTYxLDkzMS4xMTVDMTc4MS4yNzYsOTMwLjk1MiAxNzgwLjk1LDkzMC44NzEgMTc4MC41ODQsOTMwLjg3MUwxNzc5LjM2Myw5MzAuODcxQzE3NzkuMjAxLDkzMC44NzEgMTc3OS4xMTksOTMwLjk1MiAxNzc5LjExOSw5MzEuMTE1QzE3NzguNzk0LDkzMC45NTIgMTc3OC41NSw5MzAuODcxIDE3NzguMzg3LDkzMC44NzFDMTc3Ny40OTIsOTMwLjg3MSAxNzc2LjM1Miw5MzAuNzkgMTc3NC45NjksOTMwLjYyN0MxNzczLjAxNiw5MzAuNzkgMTc3Mi4wMzksOTMxLjAzNCAxNzcyLjAzOSw5MzEuMzU5QzE3NzEuNTEsOTMxLjAzNCAxNzcxLjAyMiw5MzAuODcxIDE3NzAuNTc0LDkzMC44NzFMMTc2OC4zNzcsOTMwLjg3MUMxNzY4LjIxNCw5MzAuODcxIDE3NjguMTMzLDkzMC45NTIgMTc2OC4xMzMsOTMxLjExNUMxNzY3LjgwNyw5MzAuOTUyIDE3NjcuMDc1LDkzMC43OSAxNzY1LjkzNiw5MzAuNjI3QzE3NjQuNTExLDkzMC43OSAxNzYzLjI5MSw5MzAuODcxIDE3NjIuMjczLDkzMC44NzFMMTc2MS41NDEsOTMwLjg3MUMxNzYxLjM3OCw5MzAuODcxIDE3NjEuMjk3LDkzMC45NTIgMTc2MS4yOTcsOTMxLjExNUMxNzYxLjAxMiw5MzAuOTUyIDE3NjAuMDM2LDkzMC43OSAxNzU4LjM2Nyw5MzAuNjI3QzE3NTcuMzkxLDkzMC44NzEgMTc1Ni45MDIsOTMxLjExNSAxNzU2LjkwMiw5MzEuMzU5TDE3NTUuMTkzLDkzMS4xMTVMMTc1Mi43NTIsOTMxLjExNUwxNzUyLjI2NCw5MzEuMzU5QzE3NTIuMjY0LDkzMS4yMzcgMTc1Mi4wMiw5MzAuOTkzIDE3NTEuNTMxLDkzMC42MjdDMTc1MS4xMjQsOTMwLjg3MSAxNzUwLjIyOSw5MzEuMTE1IDE3NDguODQ2LDkzMS4zNTlMMTc0Ny42MjUsOTMwLjYyN0wxNzQ3LjM4MSw5MzAuNjI3QzE3NDYuNzMsOTMwLjk1MiAxNzQ2LjQwNCw5MzEuMTk3IDE3NDYuNDA0LDkzMS4zNTlDMTc0NS44NzUsOTMxLjAzNCAxNzQ1LjM4Nyw5MzAuODcxIDE3NDQuOTQsOTMwLjg3MUwxNzQ0Ljk0LDkzMS4xMTVMMTc0NC40NTEsOTMwLjg3MUwxNzQzLjcxOSw5MzAuODcxTDE3NDMuMjMxLDkzMS4xMTVDMTc0Mi43NDIsOTMwLjM4MyAxNzQyLjQ5OCw5MjkuODEzIDE3NDIuNDk4LDkyOS40MDZDMTc0Mi42NjEsOTI3LjM3MiAxNzQyLjc0Miw5MjYuMTUxIDE3NDIuNzQyLDkyNS43NDRDMTc0Mi43NDIsOTI0LjkzIDE3NDIuNTc5LDkyNC41MjMgMTc0Mi4yNTQsOTI0LjUyM0MxNzQyLjU3OSw5MjMuODcyIDE3NDIuNzQyLDkyMy4zMDMgMTc0Mi43NDIsOTIyLjgxNEwxNzQyLjQ5OCw5MjIuODE0TDE3NDIuNzQyLDkyMi4zMjZDMTc0Mi43NDIsOTIxLjc1NiAxNzQyLjY2MSw5MjEuMDI0IDE3NDIuNDk4LDkyMC4xMjlMMTc0Mi43NDIsOTE4LjQyQzE3NDIuNTc5LDkxNi44NzQgMTc0Mi40OTgsOTE1LjMyNyAxNzQyLjQ5OCw5MTMuNzgxTDE3NDIuNDk4LDkxMy41MzdDMTc0Mi40OTgsOTEzLjM3NCAxNzQyLjQxNyw5MTMuMjkzIDE3NDIuMjU0LDkxMy4yOTNDMTc0Mi41NzksOTEyLjc2NCAxNzQyLjc0Miw5MTIuMzU3IDE3NDIuNzQyLDkxMi4wNzJDMTc0Mi40MTcsOTExLjU0MyAxNzQyLjI1NCw5MTEuMTM2IDE3NDIuMjU0LDkxMC44NTJMMTc0Mi40OTgsOTA3LjQzNEwxNzQyLjI1NCw5MDcuNDM0QzE3NDIuNTc5LDkwNi45MDUgMTc0Mi43NDIsOTA2LjQxNiAxNzQyLjc0Miw5MDUuOTY5TDE3NDIuNzQyLDkwMy43NzFDMTc0Mi43NDIsOTAyLjk1OCAxNzQyLjU3OSw5MDIuNTUxIDE3NDIuMjU0LDkwMi41NTFMMTc0Mi40OTgsOTAyLjA2MkMxNzQyLjQ5OCw5MDEuNDkzIDE3NDIuNDE3LDkwMC43NiAxNzQyLjI1NCw4OTkuODY1QzE3NDIuNzQyLDg5OS4wMTEgMTc0Mi45ODYsODk4LjE5NyAxNzQyLjk4Niw4OTcuNDI0QzE3NDIuOTg2LDg5Ny4yNjEgMTc0Mi45MDUsODk3LjE4IDE3NDIuNzQyLDg5Ny4xOEwxNzQyLjk4Niw4OTYuNjkxTDE3NDIuOTg2LDg5NS45NTlDMTc0Mi42NjEsODk1LjMwOCAxNzQyLjQxNyw4OTQuOTgyIDE3NDIuMjU0LDg5NC45ODJMMTc0Mi40OTgsODk0LjQ5NEwxNzQyLjQ5OCw4OTMuNzYyQzE3NDIuNDk4LDg5My41OTkgMTc0Mi40MTcsODkzLjUxOCAxNzQyLjI1NCw4OTMuNTE4QzE3NDIuNzQyLDg5Mi40NiAxNzQyLjk4Niw4OTEuNzI3IDE3NDIuOTg2LDg5MS4zMkwxNzQyLjk4Niw4OTEuMDc2QzE3NDIuNjYxLDg5MC40MjUgMTc0Mi40MTcsODkwLjEgMTc0Mi4yNTQsODkwLjFDMTc0Mi41NzksODg5LjU3MSAxNzQyLjc0Miw4ODkuMDgyIDE3NDIuNzQyLDg4OC42MzVMMTc0Mi43NDIsODg3LjY1OEMxNzQyLjc0Miw4ODcuMDg5IDE3NDIuNjYxLDg4Ni4zNTYgMTc0Mi40OTgsODg1LjQ2MUMxNzQyLjY2MSw4ODUuMjE3IDE3NDIuNzQyLDg4NC43MjggMTc0Mi43NDIsODgzLjk5NkwxNzQyLjQ5OCw4ODMuOTk2TDE3NDIuNzQyLDg4My41MDhMMTc0Mi43NDIsODgzLjI2NEMxNzQyLjc0Miw4ODIuMTI0IDE3NDIuNTc5LDg4MS41NTUgMTc0Mi4yNTQsODgxLjU1NUMxNzQyLjU3OSw4ODAuNzQxIDE3NDIuODI0LDg4MC4zMzQgMTc0Mi45ODYsODgwLjMzNEwxNzQyLjc0Miw4NzkuODQ2TDE3NDIuNzQyLDg3OC4xMzdDMTc0Mi43NDIsODc3Ljk3NCAxNzQyLjU3OSw4NzcuMzIzIDE3NDIuMjU0LDg3Ni4xODRDMTc0Mi4zNzYsODc1LjIwNyAxNzQyLjYyLDg3NC43MTkgMTc0Mi45ODYsODc0LjcxOUMxNzQyLjY2MSw4NzMuOTA1IDE3NDIuNDE3LDg3My40OTggMTc0Mi4yNTQsODczLjQ5OEMxNzQyLjU3OSw4NzIuNjQ0IDE3NDIuNzQyLDg3MS45OTIgMTc0Mi43NDIsODcxLjU0NUMxNzQyLjU3OSw4NzEuMDU3IDE3NDIuNDE3LDg3MC44MTIgMTc0Mi4yNTQsODcwLjgxMkMxNzQyLjU3OSw4NzAuMjg0IDE3NDIuNzQyLDg2OS44NzcgMTc0Mi43NDIsODY5LjU5MkwxNzQyLjQ5OCw4NjguNjE1TDE3NDIuNzQyLDg2OC4xMjdMMTc0Mi4yNTQsODY2LjkwNkMxNzQyLjM3Niw4NjYuMjU1IDE3NDIuNTM5LDg2NS45MyAxNzQyLjc0Miw4NjUuOTNMMTc0Mi40OTgsODY0Ljk1M0wxNzQyLjc0Miw4NjIuNTEyQzE3NDIuNTc5LDg2Mi4wMjMgMTc0Mi40MTcsODYxLjc3OSAxNzQyLjI1NCw4NjEuNzc5TDE3NDIuNDk4LDg1OC44NUwxNzQyLjQ5OCw4NTUuNjc2QzE3NDIuNDk4LDg1NS4xMDYgMTc0Mi41NzksODU0LjM3NCAxNzQyLjc0Miw4NTMuNDc4QzE3NDIuNjIsODUyLjgyNyAxNzQyLjQ1Nyw4NTIuNTAyIDE3NDIuMjU0LDg1Mi41MDJMMTc0Mi43NDIsODUxLjUyNUMxNzQyLjQxNyw4NTAuOTk2IDE3NDIuMjU0LDg1MC41MDggMTc0Mi4yNTQsODUwLjA2MUwxNzQyLjI1NCw4NDkuODE2TDE3NDIuNzQyLDg0OC4xMDdMMTc0Mi4yNTQsODQ3LjEzMUMxNzQyLjQ5OCw4NDcuMTMxIDE3NDIuOTg2LDg0Ni4zOTggMTc0My43MTksODQ0LjkzNEwxNzQ0LjIwNyw4NDQuOTM0TDE3NDUuNDI4LDg0NS4xNzhDMTc0Ni4wNzksODQ1LjA1NiAxNzQ2LjQwNCw4NDQuODkzIDE3NDYuNDA0LDg0NC42ODlaTTE3OTAuNTk0LDg1OS4wOTRDMTc5MC41OTQsODU5LjkwOCAxNzkwLjc1Nyw4NjAuMzE0IDE3OTEuMDgyLDg2MC4zMTRDMTc5MC44NzksODYxLjczOSAxNzkwLjYzNCw4NjIuNjM0IDE3OTAuMzUsODYzQzE3OTAuNTEyLDg2Ni40OTkgMTc5MC41OTQsODY5LjAyMiAxNzkwLjU5NCw4NzAuNTY4QzE3OTAuNTk0LDg3MC45MzUgMTc5MC41MTIsODcxLjgzIDE3OTAuMzUsODczLjI1NEMxNzkwLjUxMiw4NzQuMzkzIDE3OTAuNjc1LDg3NC45NjMgMTc5MC44MzgsODc0Ljk2M0wxNzkwLjU5NCw4NzUuNDUxTDE3OTAuNTk0LDg4MS4wNjZDMTc5MC42MzQsODgzLjgzMyAxNzkwLjc5Nyw4ODUuMjE3IDE3OTEuMDgyLDg4NS4yMTdDMTc5MC41OTQsODg2LjUxOSAxNzkwLjM1LDg4Ny4yNTEgMTc5MC4zNSw4ODcuNDE0QzE3OTAuNTEyLDg4OC44MzggMTc5MC41OTQsODg5LjczMyAxNzkwLjU5NCw4OTAuMUwxNzkwLjM1LDg5MS41NjRMMTc5MC4xMDYsODkxLjU2NEMxNzg4Ljk2Niw4OTAuNDI1IDE3ODguMzk3LDg4OS4yMDQgMTc4OC4zOTcsODg3LjkwMkMxNzg2Ljg1LDg4Ny4yMTEgMTc4NS43MTEsODg1LjUwMiAxNzg0Ljk3OSw4ODIuNzc1QzE3ODQuNDUsODgyLjc3NSAxNzgzLjk2MSw4ODIuMTI0IDE3ODMuNTE0LDg4MC44MjJDMTc4Mi43NDEsODgwLjU3OCAxNzgyLjA5LDg3OS40MzkgMTc4MS41NjEsODc3LjQwNEwxNzgwLjM0LDg3Ny4xNkwxNzgwLjM0LDg3NS45MzlDMTc3OS43Nyw4NzQuNTE1IDE3NzguNzEyLDg3My4yMTMgMTc3Ny4xNjYsODcyLjAzM0MxNzc3LjE2Niw4NzAuMzI0IDE3NzYuMTA4LDg2OC40NTIgMTc3My45OTIsODY2LjQxOEwxNzczLjk5Miw4NjUuOTNMMTc3My41MDQsODY1LjkzTDE3NzMuNzQ4LDg2Ni45MDZMMTc3My41MDQsODY3Ljg4M0MxNzczLjkxMSw4NjkuNTEgMTc3NC4xNTUsODcwLjMyNCAxNzc0LjIzNiw4NzAuMzI0TDE3NzMuNTA0LDg3MS41NDVDMTc3My43NDgsODczLjQ5OCAxNzczLjk5Miw4NzQuNDc1IDE3NzQuMjM2LDg3NC40NzVDMTc3My45MTEsODc1LjI4OCAxNzczLjc0OCw4NzUuOTM5IDE3NzMuNzQ4LDg3Ni40MjhDMTc3NC4wNzQsODc4LjEzNyAxNzc0LjIzNiw4NzkuMDMyIDE3NzQuMjM2LDg3OS4xMTNDMTc3My45MTEsODc5LjY0MiAxNzczLjc0OCw4ODAuMDQ5IDE3NzMuNzQ4LDg4MC4zMzRDMTc3NC4wNzQsODgwLjg2MyAxNzc0LjIzNiw4ODEuMzUxIDE3NzQuMjM2LDg4MS43OTlDMTc3My43NDgsODgzLjM0NSAxNzczLjUwNCw4ODQuMzIyIDE3NzMuNTA0LDg4NC43MjhMMTc3My43NDgsODg0LjcyOEwxNzczLjUwNCw4ODUuMjE3TDE3NzMuNTA0LDg4NS43MDVDMTc3My41NDUsODg2LjY0MSAxNzczLjc4OSw4ODcuNTM2IDE3NzQuMjM2LDg4OC4zOTFDMTc3My45MTEsODg5LjA0MiAxNzczLjc0OCw4ODkuOTM3IDE3NzMuNzQ4LDg5MS4wNzZMMTc3My43NDgsODkyLjI5N0wxNzczLjk5Miw4OTMuNzYyTDE3NzMuNzQ4LDg5NC4yNUMxNzczLjg3LDg5NC45NDIgMTc3NC45MjgsODk2LjQ4OCAxNzc2LjkyMiw4OTguODg5QzE3NzYuOTIyLDg5OS42MjEgMTc3OC4wNjEsOTAxLjQ5MyAxNzgwLjM0LDkwNC41MDRDMTc4MS4wMzIsOTA2LjAwOSAxNzgyLjQxNSw5MDcuOTYzIDE3ODQuNDksOTEwLjM2M0MxNzg0LjQ5LDkxMS42NjUgMTc4NC44MTYsOTEyLjMxNiAxNzg1LjQ2Nyw5MTIuMzE2QzE3ODUuODc0LDkxMi4zMTYgMTc4Ni4xOTksOTEyLjk2NyAxNzg2LjQ0Myw5MTQuMjdDMTc4Ni43NjksOTE0LjI3IDE3ODguMjM0LDkxNi40NjcgMTc5MC44MzgsOTIwLjg2MUMxNzkzLjMyLDkyMy45NTQgMTc5NS4xMSw5MjUuNSAxNzk2LjIwOSw5MjUuNUMxNzk2LjU3NSw5MjUuNSAxNzk3LjQ3LDkyNS41ODEgMTc5OC44OTUsOTI1Ljc0NEMxODAzLjYxNSw5MjQuMzYxIDE4MDUuOTc1LDkyMy4wNTkgMTgwNS45NzUsOTIxLjgzOEMxODA2LjUwNCw5MjEuODM4IDE4MDYuODI5LDkyMC41MzYgMTgwNi45NTEsOTE3LjkzMkwxODA1Ljk3NSw5MTMuMjkzQzE4MDYuNjI2LDkxMi4zMTYgMTgwNi45NTEsOTExLjQyMSAxODA2Ljk1MSw5MTAuNjA3TDE4MDYuOTUxLDkxMC4zNjNDMTgwNi40NjMsOTA5LjcxMiAxODA2LjIxOSw5MDkuMjI0IDE4MDYuMjE5LDkwOC44OThDMTgwNi41NDQsOTA4LjM2OSAxODA2LjcwNyw5MDcuOTYzIDE4MDYuNzA3LDkwNy42NzhMMTgwNi40NjMsOTA1Ljk2OUMxODA2Ljc4OCw5MDUuOTY5IDE4MDYuOTUxLDkwNS44MDYgMTgwNi45NTEsOTA1LjQ4QzE4MDYuNjI2LDkwNC4zIDE4MDYuNDYzLDkwMy42NDkgMTgwNi40NjMsOTAzLjUyN0MxODA2LjQ2Myw5MDIuNjMyIDE4MDYuNjI2LDkwMS40MTEgMTgwNi45NTEsODk5Ljg2NUMxODA2Ljc4OCw4OTcuOTEyIDE4MDYuNTQ0LDg5Ni41MjkgMTgwNi4yMTksODk1LjcxNUMxODA2LjM4Miw4OTMuNjQgMTgwNi42MjYsODkyLjAxMiAxODA2Ljk1MSw4OTAuODMyTDE4MDUuOTc1LDg4Ny4xN0MxODA2LjIxOSw4ODcuMTcgMTgwNi41NDQsODg2Ljg0NCAxODA2Ljk1MSw4ODYuMTkzQzE4MDYuNjI2LDg4My43NTIgMTgwNi40NjMsODgyLjEyNCAxODA2LjQ2Myw4ODEuMzExQzE4MDYuNzg4LDg4MS4zMTEgMTgwNi45NTEsODgxLjA2NiAxODA2Ljk1MSw4ODAuNTc4TDE4MDYuNzA3LDg3OS4zNTdDMTgwNi44Nyw4NzguNzA2IDE4MDYuOTUxLDg3OC4wNTUgMTgwNi45NTEsODc3LjQwNEMxODA2LjYyNiw4NzcuNDA0IDE4MDYuNDYzLDg3Ny4yNDIgMTgwNi40NjMsODc2LjkxNkwxODA2LjQ2Myw4NzYuNjcyTDE4MDYuOTUxLDg3NS45MzlMMTgwNi45NTEsODc1LjY5NUMxODA2LjQ2Myw4NzMuNzAxIDE4MDYuMjE5LDg3Mi4zMTggMTgwNi4yMTksODcxLjU0NUwxODA2Ljk1MSw4NzAuMzI0TDE4MDYuOTUxLDg2OS44MzZMMTgwNi40NjMsODY5LjEwM0wxODA2Ljk1MSw4NjguMzcxTDE4MDYuOTUxLDg2Ny44ODNMMTgwNi40NjMsODY3LjE1TDE4MDYuNDYzLDg2Ni42NjJMMTgwNi45NTEsODY1LjkzTDE4MDYuOTUxLDg2NS42ODZDMTgwNi45NTEsODY0Ljg3MiAxODA2Ljc4OCw4NjQuNDY1IDE4MDYuNDYzLDg2NC40NjVDMTgwNi42MjYsODYyLjAyMyAxODA2LjcwNyw4NjAuMjMzIDE4MDYuNzA3LDg1OS4wOTRMMTgwNi43MDcsODU2LjY1MkMxODA1Ljg1Myw4NTMuNTYgMTgwNC42MzIsODUyLjAxNCAxODAzLjA0NSw4NTIuMDE0QzE4MDMuMDQ1LDg1MS40ODUgMTgwMi42MzgsODUwLjk5NiAxODAxLjgyNCw4NTAuNTQ5TDE4MDEuNTgsODUwLjU0OUMxODAxLjA1MSw4NTAuNTQ5IDE4MDAuNjQ0LDg1MC42MyAxODAwLjM1OSw4NTAuNzkzTDE3OTkuMTM5LDg1MC41NDlDMTc5NS4xMSw4NTAuNTQ5IDE3OTIuMzQzLDg1Mi40MjEgMTc5MC44MzgsODU2LjE2NEwxNzkwLjU5NCw4NTkuMDk0Wk0xNzUxLjI4Nyw4NTQuOTQzTDE3NTEuMjg3LDg1NS45MkMxNzUxLjI4Nyw4NTcuNzUxIDE3NTEuMzY5LDg2MC4xMTEgMTc1MS41MzEsODYzQzE3NTEuMDQzLDg2My44MTQgMTc1MC43OTksODY0LjQ2NSAxNzUwLjc5OSw4NjQuOTUzTDE3NTAuNzk5LDg2NS45M0MxNzUwLjk2Miw4NjcuMDI4IDE3NTEuMjA2LDg2Ny41OTggMTc1MS41MzEsODY3LjYzOUMxNzUxLjIwNiw4NjguMTY4IDE3NTEuMDQzLDg2OC42NTYgMTc1MS4wNDMsODY5LjEwM0MxNzUxLjA0Myw4NjkuNTEgMTc1MS4yODcsODcwLjQ4NyAxNzUxLjc3NSw4NzIuMDMzQzE3NTEuNzc1LDg3Mi41NjIgMTc1MS40NSw4NzMuMjk1IDE3NTAuNzk5LDg3NC4yM0wxNzUwLjc5OSw4NzQuNzE5TDE3NTEuMjg3LDg3NS40NTFDMTc1MC45NjIsODc3LjQ4NiAxNzUwLjc5OSw4NzguNzA2IDE3NTAuNzk5LDg3OS4xMTNDMTc1MS4xMjQsODc5LjI3NiAxNzUxLjM2OSw4NzkuMzU3IDE3NTEuNTMxLDg3OS4zNTdMMTc1MS4yODcsODgxLjU1NUwxNzUxLjUzMSw4ODQuNDg0QzE3NTEuMjA2LDg4NS4wOTUgMTc1MS4wNDMsODg1Ljc0NiAxNzUxLjA0Myw4ODYuNDM3QzE3NTEuNTMxLDg4Ny4wNDggMTc1MS43NzUsODg3LjUzNiAxNzUxLjc3NSw4ODcuOTAyQzE3NTEuMTI0LDg4OC44NzkgMTc1MC43OTksODg5LjYxMSAxNzUwLjc5OSw4OTAuMUMxNzUwLjc5OSw4OTAuMzQ0IDE3NTEuMTI0LDg5MC42NjkgMTc1MS43NzUsODkxLjA3NkMxNzUxLjI4Nyw4OTEuNzI3IDE3NTAuOTYyLDg5My4yNzMgMTc1MC43OTksODk1LjcxNUwxNzUyLjAyLDg5Ni40NDdMMTc1MS4yODcsODk3LjY2OEwxNzUxLjI4Nyw4OTkuODY1QzE3NTEuMjg3LDkwMC4wMjggMTc1MS4zNjksOTAwLjEwOSAxNzUxLjUzMSw5MDAuMTA5QzE3NTEuMjA2LDkwMC41OTggMTc1MS4wNDMsOTAxLjE2NyAxNzUxLjA0Myw5MDEuODE4QzE3NTEuMDQzLDkwMy4xMiAxNzUxLjE4NSw5MDMuNzcxIDE3NTEuNDcsOTAzLjc3MUwxNzUxLjIyNiw5MDUuMjM2QzE3NTEuMjI2LDkwNi4wMDkgMTc1MS4zMDgsOTA2LjgyMyAxNzUxLjQ3LDkwNy42NzhDMTc1MS4xODUsOTEwLjIgMTc1MS4wNDMsOTEyLjIzNSAxNzUxLjA0Myw5MTMuNzgxTDE3NTEuMjg3LDkxMy43ODFMMTc1MS4wNDMsOTE0LjI3TDE3NTEuMDQzLDkxNC41MTRDMTc1MS4yMDYsOTE1LjYxMiAxNzUxLjQ1LDkxNi4xODIgMTc1MS43NzUsOTE2LjIyM0MxNzUxLjc3NSw5MTYuMzg1IDE3NTEuNDUsOTE2Ljg3NCAxNzUwLjc5OSw5MTcuNjg3TDE3NTAuNzk5LDkxNy45MzJDMTc1MC43OTksOTE4LjI5OCAxNzUwLjg4LDkxOC42MjMgMTc1MS4wNDMsOTE4LjkwOEMxNzUwLjg4LDkxOS4xOTMgMTc1MC43OTksOTE5LjUxOSAxNzUwLjc5OSw5MTkuODg1QzE3NTAuNzk5LDkyMC45OTUgMTc1MS41MzEsOTIyLjA2NCAxNzUyLjk5Niw5MjMuMDkyQzE3NTUuMjM0LDkyNC44MTkgMTc1Ni45NDMsOTI1LjY4MyAxNzU4LjEyMyw5MjUuNjgzTDE3NTkuMSw5MjUuNjgzQzE3NjMuOTgyLDkyNC40NDYgMTc2Ni40MjQsOTIzLjU2OCAxNzY2LjQyNCw5MjMuMDQ5TDE3NjYuNDI0LDkyMi41N0wxNzY2LjE4LDkyMS4zNUMxNzY2LjgzMSw5MjEuMzUgMTc2Ny4xNTYsOTIwLjM3MyAxNzY3LjE1Niw5MTguNDJMMTc2Ny4xNTYsOTE2LjQ2N0MxNzY3LjE1Niw5MTYuMzA0IDE3NjcuMDc1LDkxNi4yMjMgMTc2Ni45MTIsOTE2LjIyM0MxNzY3LjIzOCw5MTUuNjk0IDE3NjcuNCw5MTUuMjg3IDE3NjcuNCw5MTUuMDAyQzE3NjcuMDc1LDkxNC40NzMgMTc2Ni45MTIsOTE0LjA2NiAxNzY2LjkxMiw5MTMuNzgxTDE3NjcuMTU2LDkxMC4zNjNMMTc2Ni45MTIsOTEwLjM2M0wxNzY3LjE1Niw5MDkuODc1TDE3NjcuMTU2LDkwOS4zODdDMTc2Ny4xNTYsOTA4Ljg1OCAxNzY3LjA3NSw5MDguNDUxIDE3NjYuOTEyLDkwOC4xNjZMMTc2Ny4xNTYsOTA2LjcwMUwxNzY2LjkxMiw5MDUuNDhMMTc2Ny4xNTYsOTA0LjI2QzE3NjcuMTU2LDkwNC4xMzggMTc2Ny4wNzUsOTAzLjY0OSAxNzY2LjkxMiw5MDIuNzk1QzE3NjcuMjM4LDkwMi4yNjYgMTc2Ny40LDkwMS43NzggMTc2Ny40LDkwMS4zM0wxNzY3LjQsODk5LjYyMUMxNzY3LjQsODk5LjQxOCAxNzY3LjIzOCw4OTguNTIyIDE3NjYuOTEyLDg5Ni45MzZMMTc2Ni45MTIsODk2LjY5MUwxNzY3LjY0NSw4OTQuMjVMMTc2Ny42NDUsODk0LjAwNkMxNzY3LjMxOSw4OTMuMzU1IDE3NjcuMDc1LDg5My4wMjkgMTc2Ni45MTIsODkzLjAyOUwxNzY3LjQsODkyLjA1M0wxNzY3LjE1Niw4ODguNjM1TDE3NjcuNCw4ODYuOTI2TDE3NjcuMTU2LDg4Ni45MjZMMTc2Ny40LDg4Ni40MzdDMTc2Ny40LDg4Ni4xMTIgMTc2Ny4yMzgsODg1LjI5OCAxNzY2LjkxMiw4ODMuOTk2QzE3NjcuMDM0LDg4My45OTYgMTc2Ny4yNzgsODgzLjc1MiAxNzY3LjY0NSw4ODMuMjY0TDE3NjcuNCw4ODIuNzc1TDE3NjcuNCw4ODEuMDY2QzE3NjcuNCw4ODAuOTA0IDE3NjcuMjM4LDg4MC4yNTMgMTc2Ni45MTIsODc5LjExM0MxNzY3LjAzNCw4NzguMTM3IDE3NjcuMjc4LDg3Ny42NDggMTc2Ny42NDUsODc3LjY0OEMxNzY3LjMxOSw4NzYuODM1IDE3NjcuMDc1LDg3Ni40MjggMTc2Ni45MTIsODc2LjQyOEMxNzY3LjIzOCw4NzUuNTczIDE3NjcuNCw4NzQuOTIyIDE3NjcuNCw4NzQuNDc1QzE3NjcuMjM4LDg3My45ODYgMTc2Ny4wNzUsODczLjc0MiAxNzY2LjkxMiw4NzMuNzQyQzE3NjcuMjM4LDg3My4yMTMgMTc2Ny40LDg3Mi44MDYgMTc2Ny40LDg3Mi41MjFMMTc2Ny4xNTYsODcxLjU0NUwxNzY3LjQsODcxLjA1N0wxNzY2LjkxMiw4NjkuODM2QzE3NjcuMDM0LDg2OS4xODUgMTc2Ny4xOTcsODY4Ljg1OSAxNzY3LjQsODY4Ljg1OUwxNzY3LjE1Niw4NjcuODgzTDE3NjcuNCw4NjUuNDQxQzE3NjcuMjM4LDg2NC45NTMgMTc2Ny4wNzUsODY0LjcwOSAxNzY2LjkxMiw4NjQuNzA5TDE3NjcuMTU2LDg2MS43NzlMMTc2Ny4xNTYsODU4LjYwNUMxNzY3LjE1Niw4NTguMDM2IDE3NjcuMjM4LDg1Ny4zMDMgMTc2Ny40LDg1Ni40MDhDMTc2NS4yNDQsODUyLjY2NSAxNzYzLjEyOCw4NTAuNzkzIDE3NjEuMDUzLDg1MC43OTNMMTc1OS44MzIsODUwLjc5M0MxNzU5LjQ2Niw4NTAuNzkzIDE3NTkuMTQsODUwLjg3NCAxNzU4Ljg1Niw4NTEuMDM3QzE3NTguNTcxLDg1MC44NzQgMTc1OC4yNDUsODUwLjc5MyAxNzU3Ljg3OSw4NTAuNzkzQzE3NTQuMjk4LDg1MS44MSAxNzUyLjUwOCw4NTIuNzg3IDE3NTIuNTA4LDg1My43MjNDMTc1Mi41MDgsODU0LjAwNyAxNzUyLjEwMSw4NTQuNDE0IDE3NTEuMjg3LDg1NC45NDNaIiBzdHlsZT0iZmlsbDpyZ2IoMTI4LDEyOCwxMjgpO2ZpbGwtcnVsZTpub256ZXJvOyIvPgogICAgICAgICAgICA8cGF0aCBkPSJNMTgxNy44NzcsODQ0LjY4OUMxODE4LjY1LDg0NS4wMTUgMTgxOS42MjYsODQ1LjE3OCAxODIwLjgwNiw4NDUuMTc4QzE4MjEuMDEsODQ1LjE3OCAxODIxLjgyMyw4NDUuMDk2IDE4MjMuMjQ4LDg0NC45MzRDMTgyMy44OTksODQ1LjA1NiAxODI0LjIyNCw4NDUuMjE4IDE4MjQuMjI0LDg0NS40MjJDMTgyNS4zNjMsODQ1LjI1OSAxODI2LjA5Niw4NDUuMDk2IDE4MjYuNDIxLDg0NC45MzRMMTgyOC4xMyw4NDUuMTc4QzE4MjguNTM3LDg0NS4xNzggMTgyOS4xODgsODQ1LjA5NiAxODMwLjA4NCw4NDQuOTM0QzE4MzAuOTM4LDg0NS4wOTYgMTgzMS43NTIsODQ1LjE3OCAxODMyLjUyNSw4NDUuMTc4QzE4MzMuODI3LDg0NS4xNzggMTgzNC40NzgsODQ1LjAxNSAxODM0LjQ3OCw4NDQuNjg5QzE4MzUuMDg4LDg0NS4wMTUgMTgzNS44MjEsODQ1LjE3OCAxODM2LjY3NSw4NDUuMTc4TDE4MzcuMTY0LDg0NC45MzRMMTgzNy42NTIsODQ1LjE3OEMxODM4LjMwMyw4NDUuMDU2IDE4MzguNjI4LDg0NC44OTMgMTgzOC42MjgsODQ0LjY4OUwxODM5Ljg0OSw4NDQuOTM0TDE4NDAuODI2LDg0NC45MzRDMTg0MS42NCw4NDQuOTM0IDE4NDIuODYsODQ1LjAxNSAxODQ0LjQ4OCw4NDUuMTc4TDE4NDQuNDg4LDg0NC45MzRMMTg0NC45NzYsODQ1LjE3OEMxODQ1Ljc5LDg0NS4xNzggMTg0Ni4xOTcsODQ1LjAxNSAxODQ2LjE5Nyw4NDQuNjg5QzE4NDcuMTczLDg0NS4wMTUgMTg0OC4zOTQsODQ1LjE3OCAxODQ5Ljg1OSw4NDUuMTc4QzE4NTAuMzQ3LDg0NS4wMTUgMTg1MC41OTEsODQ0Ljg1MiAxODUwLjU5MSw4NDQuNjg5QzE4NTEuMTIsODQ1LjAxNSAxODUxLjYwOSw4NDUuMTc4IDE4NTIuMDU2LDg0NS4xNzhMMTg1Mi4zLDg0NS4xNzhMMTg1My43NjUsODQ0LjkzNEMxODU0LjA1LDg0NS4wOTYgMTg1NC40NTcsODQ1LjE3OCAxODU0Ljk4Niw4NDUuMTc4TDE4NTUuOTYyLDg0NC42ODlDMTg1Ny4zNDYsODQ0Ljg1MiAxODU4LjQ4NSw4NDQuOTM0IDE4NTkuMzgsODQ0LjkzNEMxODU5LjU0Myw4NDQuOTM0IDE4NTkuNjI1LDg0NC44NTIgMTg1OS42MjUsODQ0LjY4OUMxODYwLjI3Niw4NDUuMDE1IDE4NjEuMTcxLDg0NS4xNzggMTg2Mi4zMSw4NDUuMTc4TDE4NjMuMjg3LDg0NS4xNzhDMTg2My40NDksODQ1LjE3OCAxODYzLjUzMSw4NDUuMDk2IDE4NjMuNTMxLDg0NC45MzRMMTg2NC4wMTksODQ1LjE3OEwxODY2LjIxNiw4NDUuMTc4QzE4NjcuMDMsODQ1LjE3OCAxODY3LjQzNyw4NDUuMDE1IDE4NjcuNDM3LDg0NC42ODlMMTg2OC40MTQsODQ1LjE3OEMxODY5LjcxNiw4NDUuMDU2IDE4NzAuMzY3LDg0NC44OTMgMTg3MC4zNjcsODQ0LjY4OUMxODcxLjA5OSw4NDUuMDE1IDE4NzEuOTEzLDg0NS4xNzggMTg3Mi44MDgsODQ1LjE3OEwxODcyLjgwOCw4NDQuOTM0TDE4NzMuMjk2LDg0NS4xNzhMMTg3NC4wMjksODQ1LjE3OEMxODc0LjE5Miw4NDUuMTc4IDE4NzQuMjczLDg0NS4wOTYgMTg3NC4yNzMsODQ0LjkzNEwxODc0Ljc2MSw4NDUuMTc4TDE4NzUuOTgyLDg0NS4xNzhDMTg3Ni43OTYsODQ1LjE3OCAxODc3LjIwMyw4NDUuMDE1IDE4NzcuMjAzLDg0NC42ODlDMTg3Ny43MzIsODQ1LjAxNSAxODc4LjIyLDg0NS4xNzggMTg3OC42NjgsODQ1LjE3OEwxODc5LjQsODQ1LjE3OEMxODgwLjIxNCw4NDUuMTc4IDE4ODAuNjIxLDg0NS4wMTUgMTg4MC42MjEsODQ0LjY4OUMxODgyLjczNyw4NDUuMDU2IDE4ODMuNzk0LDg0NS4zIDE4ODMuNzk0LDg0NS40MjJDMTg4NC42MDgsODQ1LjA5NiAxODg1LjAxNSw4NDQuODUyIDE4ODUuMDE1LDg0NC42ODlMMTg4NS41MDMsODQ0LjkzNEwxODg2LjIzNiw4NDQuOTM0QzE4ODYuMzk5LDg0NC45MzQgMTg4Ni40OCw4NDQuODUyIDE4ODYuNDgsODQ0LjY4OUMxODg2Ljg4Nyw4NDQuNjg5IDE4ODcuNTM4LDg0NS4zNCAxODg4LjQzMyw4NDYuNjQzQzE4ODguMTA4LDg0Ny4xNzIgMTg4Ny45NDUsODQ3LjU3OCAxODg3Ljk0NSw4NDcuODYzQzE4ODguMTA4LDg0OC4zNTIgMTg4OC4yNyw4NDguNTk2IDE4ODguNDMzLDg0OC41OTZDMTg4Ny45NDUsODQ5LjQwOSAxODg3LjcwMSw4NTAuMDYxIDE4ODcuNzAxLDg1MC41NDlDMTg4Ny43NDEsODUxLjIgMTg4Ny45MDQsODUxLjUyNSAxODg4LjE4OSw4NTEuNTI1QzE4ODcuODYzLDg1Mi4wNTQgMTg4Ny43MDEsODUyLjU0MyAxODg3LjcwMSw4NTIuOTlDMTg4Ny43MDEsODUzLjgwNCAxODg3Ljg2Myw4NTQuMjExIDE4ODguMTg5LDg1NC4yMTFDMTg4Ny44NjMsODU0LjY5OSAxODg3LjcwMSw4NTUuMjY5IDE4ODcuNzAxLDg1NS45MkMxODg3Ljc0MSw4NTcuMjIyIDE4ODcuOTA0LDg1Ny44NzMgMTg4OC4xODksODU3Ljg3M0wxODg3Ljk0NSw4NTguMzYxTDE4ODcuOTQ1LDg1OS4wOTRDMTg4Ny45NDUsODU5LjI1NiAxODg4LjAyNiw4NTkuMzM4IDE4ODguMTg5LDg1OS4zMzhMMTg4Ny43MDEsODYxLjA0N0MxODg4LjE4OSw4NjEuODYxIDE4ODguNDMzLDg2Mi42NzQgMTg4OC40MzMsODYzLjQ4OEMxODg4LjQzMyw4NjMuOTc3IDE4ODguMTg5LDg2NS4xMTYgMTg4Ny43MDEsODY2LjkwNkwxODg3LjcwMSw4NjcuMTVDMTg4Ny43MDEsODY3LjMxMyAxODg3Ljc4Miw4NjcuMzk1IDE4ODcuOTQ1LDg2Ny4zOTVDMTg4Ny43ODIsODY3LjcyIDE4ODcuNzAxLDg2Ny45NjQgMTg4Ny43MDEsODY4LjEyN0MxODg4LjA2Nyw4NjkuOTE3IDE4ODguMzExLDg3MC44MTIgMTg4OC40MzMsODcwLjgxMkwxODg3LjcwMSw4NzIuMDMzQzE4ODcuOTQ1LDg3My45ODYgMTg4OC4xODksODc0Ljk2MyAxODg4LjQzMyw4NzQuOTYzQzE4ODguMTA4LDg3NS43NzcgMTg4Ny45NDUsODc2LjQyOCAxODg3Ljk0NSw4NzYuOTE2QzE4ODcuOTQ1LDg3Ni45OTcgMTg4OC4xMDgsODc3Ljg5MyAxODg4LjQzMyw4NzkuNjAyQzE4ODguMTA4LDg4MC4xMzEgMTg4Ny45NDUsODgwLjUzNyAxODg3Ljk0NSw4ODAuODIyQzE4ODguMjcsODgxLjM1MSAxODg4LjQzMyw4ODEuODM5IDE4ODguNDMzLDg4Mi4yODdDMTg4Ny45NDUsODgzLjgzMyAxODg3LjcwMSw4ODQuODEgMTg4Ny43MDEsODg1LjIxN0wxODg3Ljk0NSw4ODUuMjE3TDE4ODcuNzAxLDg4NS43MDVMMTg4Ny43MDEsODg2LjE5M0MxODg3Ljc0MSw4ODcuMTI5IDE4ODcuOTg2LDg4OC4wMjQgMTg4OC40MzMsODg4Ljg3OUMxODg4LjEwOCw4ODkuNTMgMTg4Ny45NDUsODkwLjQyNSAxODg3Ljk0NSw4OTEuNTY0TDE4ODcuOTQ1LDg5My41MThDMTg4Ny45NDUsODkzLjY4IDE4ODguMDI2LDg5My43NjIgMTg4OC4xODksODkzLjc2MkwxODg3Ljk0NSw4OTQuMjVMMTg4Ny45NDUsODk0LjQ5NEMxODg3Ljk4Niw4OTUuMzA4IDE4ODguMTQ4LDg5NS43MTUgMTg4OC40MzMsODk1LjcxNUwxODg4LjE4OSw4OTYuMjAzTDE4ODguMTg5LDg5Ny45MTJDMTg4OC4xODksODk4LjA3NSAxODg4LjI3LDg5OC4xNTYgMTg4OC40MzMsODk4LjE1NkwxODg3Ljk0NSw4OTkuMTMzTDE4ODguMTg5LDkwMC4zNTNDMTg4Ny44NjMsOTAyLjc5NSAxODg3LjcwMSw5MDQuNTg1IDE4ODcuNzAxLDkwNS43MjVMMTg4Ny45NDUsOTA1LjcyNUwxODg3LjcwMSw5MDYuMjEzQzE4ODcuODIzLDkwNi44NjQgMTg4Ny45ODYsOTA3LjE4OSAxODg4LjE4OSw5MDcuMTg5QzE4ODcuODYzLDkwNy43MTggMTg4Ny43MDEsOTA4LjIwNyAxODg3LjcwMSw5MDguNjU0QzE4ODguMDI2LDkwOS40NjggMTg4OC4yNyw5MDkuODc1IDE4ODguNDMzLDkwOS44NzVDMTg4OC4xMDgsOTEwLjQwNCAxODg3Ljk0NSw5MTAuODkyIDE4ODcuOTQ1LDkxMS4zNEwxODg3Ljk0NSw5MTIuODA1QzE4ODcuOTQ1LDkxMi45NjcgMTg4OC4wMjYsOTEzLjA0OSAxODg4LjE4OSw5MTMuMDQ5TDE4ODcuOTQ1LDkxMy41MzdMMTg4Ny45NDUsOTE0Ljc1OEMxODg3Ljk0NSw5MTQuOTIxIDE4ODguMDI2LDkxNS4wMDIgMTg4OC4xODksOTE1LjAwMkwxODg3Ljk0NSw5MTUuNDlDMTg4OC4wMjYsOTE3LjI4MSAxODg4LjE4OSw5MTguMTc2IDE4ODguNDMzLDkxOC4xNzZMMTg4OC4xODksOTE4LjY2NEwxODg4LjE4OSw5MTkuODg1QzE4ODguMTg5LDkyMC4wNDggMTg4OC4yNyw5MjAuMTI5IDE4ODguNDMzLDkyMC4xMjlDMTg4OC4xMDgsOTIwLjY1OCAxODg3Ljk0NSw5MjEuMDY1IDE4ODcuOTQ1LDkyMS4zNUMxODg4LjI3LDkyMS44NzkgMTg4OC40MzMsOTIyLjM2NyAxODg4LjQzMyw5MjIuODE0QzE4ODguNDMzLDkyMy4xNCAxODg4LjE4OSw5MjMuNzEgMTg4Ny43MDEsOTI0LjUyM0MxODg3LjkwNCw5MjUuNjYzIDE4ODguMTQ4LDkyNi4yMzIgMTg4OC40MzMsOTI2LjIzMkwxODg3LjcwMSw5MjguNDNDMTg4Ny44MjMsOTI5LjA4MSAxODg3Ljk4Niw5MjkuNDA2IDE4ODguMTg5LDkyOS40MDZDMTg4OC4xODksOTMwLjE3OSAxODg3LjIxMiw5MzAuODMgMTg4NS4yNTksOTMxLjM1OUwxODgxLjg0MSw5MzAuNjI3QzE4ODAuNTM5LDkzMC43OSAxODc5Ljg4OCw5MzEuMDM0IDE4NzkuODg4LDkzMS4zNTlDMTg3OS4zNTksOTMxLjAzNCAxODc4Ljg3MSw5MzAuODcxIDE4NzguNDIzLDkzMC44NzFDMTg3OC4yNjEsOTMwLjg3MSAxODc4LjE3OSw5MzAuOTUyIDE4NzguMTc5LDkzMS4xMTVMMTg3Ny4yMDMsOTMwLjYyN0MxODc2LjIyNiw5MzAuNzQ5IDE4NzUuNzM4LDkzMC45MTIgMTg3NS43MzgsOTMxLjExNUwxODc1LjI1LDkzMC44NzFMMTg3NS4wMDUsOTMwLjg3MUMxODc0LjE5Miw5MzAuOTEyIDE4NzMuNzg1LDkzMS4wNzUgMTg3My43ODUsOTMxLjM1OUMxODczLjI1Niw5MzEuMDM0IDE4NzIuNzY3LDkzMC44NzEgMTg3Mi4zMiw5MzAuODcxQzE4NzIuMTU3LDkzMC44NzEgMTg3Mi4wNzYsOTMwLjk1MiAxODcyLjA3Niw5MzEuMTE1QzE4NzEuMjYyLDkzMC43OSAxODcwLjYxMSw5MzAuNjI3IDE4NzAuMTIzLDkzMC42MjdMMTg2OS4xNDYsOTMxLjExNUwxODY2Ljk0OSw5MzAuODcxTDE4NjUuNzI4LDkzMS4xMTVMMTg2NC4yNjMsOTMwLjg3MUMxODYzLjc3NSw5MzEuMDM0IDE4NjMuNTMxLDkzMS4xOTcgMTg2My41MzEsOTMxLjM1OUwxODYzLjA0Myw5MzEuMTE1TDE4NjAuODQ1LDkzMS4xMTVDMTg2MC42ODMsOTMxLjExNSAxODYwLjYwMSw5MzEuMTk3IDE4NjAuNjAxLDkzMS4zNTlDMTg2MC4wNzIsOTMxLjAzNCAxODU5LjU4NCw5MzAuODcxIDE4NTkuMTM2LDkzMC44NzFMMTg1OC44OTIsOTMwLjg3MUMxODU4LjcyOSw5MzAuODcxIDE4NTguNjQ4LDkzMC45NTIgMTg1OC42NDgsOTMxLjExNUwxODU4LjE2LDkzMC44NzFDMTg1Ny42MzEsOTMwLjg3MSAxODU3LjIyNCw5MzAuOTUyIDE4NTYuOTM5LDkzMS4xMTVMMTg1NS40NzQsOTMwLjg3MUwxODU0LjAwOSw5MzAuODcxQzE4NTMuNjQzLDkzMC44NzEgMTg1My4zMTgsOTMwLjk1MiAxODUzLjAzMyw5MzEuMTE1QzE4NTIuNzQ4LDkzMC45NTIgMTg1Mi40MjIsOTMwLjg3MSAxODUyLjA1Niw5MzAuODcxTDE4NTAuODM1LDkzMC44NzFDMTg1MC42NzMsOTMwLjg3MSAxODUwLjU5MSw5MzAuOTUyIDE4NTAuNTkxLDkzMS4xMTVDMTg1MC4yNjYsOTMwLjk1MiAxODUwLjAyMiw5MzAuODcxIDE4NDkuODU5LDkzMC44NzFDMTg0OC45NjQsOTMwLjg3MSAxODQ3LjgyNCw5MzAuNzkgMTg0Ni40NDEsOTMwLjYyN0MxODQ0LjQ4OCw5MzAuNzkgMTg0My41MTEsOTMxLjAzNCAxODQzLjUxMSw5MzEuMzU5QzE4NDIuOTgyLDkzMS4wMzQgMTg0Mi40OTQsOTMwLjg3MSAxODQyLjA0Niw5MzAuODcxTDE4MzkuODQ5LDkzMC44NzFDMTgzOS42ODYsOTMwLjg3MSAxODM5LjYwNSw5MzAuOTUyIDE4MzkuNjA1LDkzMS4xMTVDMTgzOS4yOCw5MzAuOTUyIDE4MzguNTQ3LDkzMC43OSAxODM3LjQwOCw5MzAuNjI3QzE4MzUuOTg0LDkzMC43OSAxODM0Ljc2Myw5MzAuODcxIDE4MzMuNzQ2LDkzMC44NzFMMTgzMy4wMTMsOTMwLjg3MUMxODMyLjg1LDkzMC44NzEgMTgzMi43NjksOTMwLjk1MiAxODMyLjc2OSw5MzEuMTE1QzE4MzIuNDg0LDkzMC45NTIgMTgzMS41MDgsOTMwLjc5IDE4MjkuODM5LDkzMC42MjdDMTgyOC44NjMsOTMwLjg3MSAxODI4LjM3NSw5MzEuMTE1IDE4MjguMzc1LDkzMS4zNTlMMTgyNi42NjYsOTMxLjExNUwxODI0LjIyNCw5MzEuMTE1TDE4MjMuNzM2LDkzMS4zNTlDMTgyMy43MzYsOTMxLjIzNyAxODIzLjQ5Miw5MzAuOTkzIDE4MjMuMDAzLDkzMC42MjdDMTgyMi41OTcsOTMwLjg3MSAxODIxLjcwMSw5MzEuMTE1IDE4MjAuMzE4LDkzMS4zNTlMMTgxOS4wOTcsOTMwLjYyN0wxODE4Ljg1Myw5MzAuNjI3QzE4MTguMjAyLDkzMC45NTIgMTgxNy44NzcsOTMxLjE5NyAxODE3Ljg3Nyw5MzEuMzU5QzE4MTcuMzQ4LDkzMS4wMzQgMTgxNi44NTksOTMwLjg3MSAxODE2LjQxMiw5MzAuODcxTDE4MTYuNDEyLDkzMS4xMTVMMTgxNS45MjMsOTMwLjg3MUwxODE1LjE5MSw5MzAuODcxTDE4MTQuNzAzLDkzMS4xMTVDMTgxNC4yMTQsOTMwLjM4MyAxODEzLjk3LDkyOS44MTMgMTgxMy45Nyw5MjkuNDA2QzE4MTQuMTMzLDkyNy4zNzIgMTgxNC4yMTQsOTI2LjE1MSAxODE0LjIxNCw5MjUuNzQ0QzE4MTQuMjE0LDkyNC45MyAxODE0LjA1Miw5MjQuNTIzIDE4MTMuNzI2LDkyNC41MjNDMTgxNC4wNTIsOTIzLjg3MiAxODE0LjIxNCw5MjMuMzAzIDE4MTQuMjE0LDkyMi44MTRMMTgxMy45Nyw5MjIuODE0TDE4MTQuMjE0LDkyMi4zMjZDMTgxNC4yMTQsOTIxLjc1NiAxODE0LjEzMyw5MjEuMDI0IDE4MTMuOTcsOTIwLjEyOUwxODE0LjIxNCw5MTguNDJDMTgxNC4wNTIsOTE2Ljg3NCAxODEzLjk3LDkxNS4zMjcgMTgxMy45Nyw5MTMuNzgxTDE4MTMuOTcsOTEzLjUzN0MxODEzLjk3LDkxMy4zNzQgMTgxMy44ODksOTEzLjI5MyAxODEzLjcyNiw5MTMuMjkzQzE4MTQuMDUyLDkxMi43NjQgMTgxNC4yMTQsOTEyLjM1NyAxODE0LjIxNCw5MTIuMDcyQzE4MTMuODg5LDkxMS41NDMgMTgxMy43MjYsOTExLjEzNiAxODEzLjcyNiw5MTAuODUyTDE4MTMuOTcsOTA3LjQzNEwxODEzLjcyNiw5MDcuNDM0QzE4MTQuMDUyLDkwNi45MDUgMTgxNC4yMTQsOTA2LjQxNiAxODE0LjIxNCw5MDUuOTY5TDE4MTQuMjE0LDkwMy43NzFDMTgxNC4yMTQsOTAyLjk1OCAxODE0LjA1Miw5MDIuNTUxIDE4MTMuNzI2LDkwMi41NTFMMTgxMy45Nyw5MDIuMDYyQzE4MTMuOTcsOTAxLjQ5MyAxODEzLjg4OSw5MDAuNzYgMTgxMy43MjYsODk5Ljg2NUMxODE0LjIxNCw4OTkuMDExIDE4MTQuNDU5LDg5OC4xOTcgMTgxNC40NTksODk3LjQyNEMxODE0LjQ1OSw4OTcuMjYxIDE4MTQuMzc3LDg5Ny4xOCAxODE0LjIxNCw4OTcuMThMMTgxNC40NTksODk2LjY5MUwxODE0LjQ1OSw4OTUuOTU5QzE4MTQuMTMzLDg5NS4zMDggMTgxMy44ODksODk0Ljk4MiAxODEzLjcyNiw4OTQuOTgyTDE4MTMuOTcsODk0LjQ5NEwxODEzLjk3LDg5My43NjJDMTgxMy45Nyw4OTMuNTk5IDE4MTMuODg5LDg5My41MTggMTgxMy43MjYsODkzLjUxOEMxODE0LjIxNCw4OTIuNDYgMTgxNC40NTksODkxLjcyNyAxODE0LjQ1OSw4OTEuMzJMMTgxNC40NTksODkxLjA3NkMxODE0LjEzMyw4OTAuNDI1IDE4MTMuODg5LDg5MC4xIDE4MTMuNzI2LDg5MC4xQzE4MTQuMDUyLDg4OS41NzEgMTgxNC4yMTQsODg5LjA4MiAxODE0LjIxNCw4ODguNjM1TDE4MTQuMjE0LDg4Ny42NThDMTgxNC4yMTQsODg3LjA4OSAxODE0LjEzMyw4ODYuMzU2IDE4MTMuOTcsODg1LjQ2MUMxODE0LjEzMyw4ODUuMjE3IDE4MTQuMjE0LDg4NC43MjggMTgxNC4yMTQsODgzLjk5NkwxODEzLjk3LDg4My45OTZMMTgxNC4yMTQsODgzLjUwOEwxODE0LjIxNCw4ODMuMjY0QzE4MTQuMjE0LDg4Mi4xMjQgMTgxNC4wNTIsODgxLjU1NSAxODEzLjcyNiw4ODEuNTU1QzE4MTQuMDUyLDg4MC43NDEgMTgxNC4yOTYsODgwLjMzNCAxODE0LjQ1OSw4ODAuMzM0TDE4MTQuMjE0LDg3OS44NDZMMTgxNC4yMTQsODc4LjEzN0MxODE0LjIxNCw4NzcuOTc0IDE4MTQuMDUyLDg3Ny4zMjMgMTgxMy43MjYsODc2LjE4NEMxODEzLjg0OCw4NzUuMjA3IDE4MTQuMDkyLDg3NC43MTkgMTgxNC40NTksODc0LjcxOUMxODE0LjEzMyw4NzMuOTA1IDE4MTMuODg5LDg3My40OTggMTgxMy43MjYsODczLjQ5OEMxODE0LjA1Miw4NzIuNjQ0IDE4MTQuMjE0LDg3MS45OTIgMTgxNC4yMTQsODcxLjU0NUMxODE0LjA1Miw4NzEuMDU3IDE4MTMuODg5LDg3MC44MTIgMTgxMy43MjYsODcwLjgxMkMxODE0LjA1Miw4NzAuMjg0IDE4MTQuMjE0LDg2OS44NzcgMTgxNC4yMTQsODY5LjU5MkwxODEzLjk3LDg2OC42MTVMMTgxNC4yMTQsODY4LjEyN0wxODEzLjcyNiw4NjYuOTA2QzE4MTMuODQ4LDg2Ni4yNTUgMTgxNC4wMTEsODY1LjkzIDE4MTQuMjE0LDg2NS45M0wxODEzLjk3LDg2NC45NTNMMTgxNC4yMTQsODYyLjUxMkMxODE0LjA1Miw4NjIuMDIzIDE4MTMuODg5LDg2MS43NzkgMTgxMy43MjYsODYxLjc3OUwxODEzLjk3LDg1OC44NUwxODEzLjk3LDg1NS42NzZDMTgxMy45Nyw4NTUuMTA2IDE4MTQuMDUyLDg1NC4zNzQgMTgxNC4yMTQsODUzLjQ3OEMxODE0LjA5Miw4NTIuODI3IDE4MTMuOTMsODUyLjUwMiAxODEzLjcyNiw4NTIuNTAyTDE4MTQuMjE0LDg1MS41MjVDMTgxMy44ODksODUwLjk5NiAxODEzLjcyNiw4NTAuNTA4IDE4MTMuNzI2LDg1MC4wNjFMMTgxMy43MjYsODQ5LjgxNkwxODE0LjIxNCw4NDguMTA3TDE4MTMuNzI2LDg0Ny4xMzFDMTgxMy45Nyw4NDcuMTMxIDE4MTQuNDU5LDg0Ni4zOTggMTgxNS4xOTEsODQ0LjkzNEwxODE1LjY3OSw4NDQuOTM0TDE4MTYuOSw4NDUuMTc4QzE4MTcuNTUxLDg0NS4wNTYgMTgxNy44NzcsODQ0Ljg5MyAxODE3Ljg3Nyw4NDQuNjg5Wk0xODM0LjQ3OCw4NTEuMDM3QzE4MzQuMTUzLDg1MS4wMzcgMTgzMi4zNjIsODUwLjk1NiAxODI5LjEwNyw4NTAuNzkzQzE4MjUuNjg5LDg1MS45MzIgMTgyMy45OCw4NTIuNzQ2IDE4MjMuOTgsODUzLjIzNEMxODIzLjk4LDg1My42MDEgMTgyMy41NzMsODU0LjMzMyAxODIyLjc1OSw4NTUuNDMyTDE4MjIuNzU5LDg1NS45MkMxODIyLjc1OSw4NTYuMjg2IDE4MjIuODQxLDg1Ni42MTIgMTgyMy4wMDMsODU2Ljg5NkwxODIyLjI3MSw4NjAuMzE0TDE4MjMuMDAzLDg2MS4yOTFMMTgyMy4wMDMsODYyLjI2OEMxODIyLjY3OCw4NjMuNDA3IDE4MjIuNTE1LDg2NC4wNTggMTgyMi41MTUsODY0LjIyMUMxODIyLjUxNSw4NjQuNTg3IDE4MjIuNTk3LDg2NC45MTIgMTgyMi43NTksODY1LjE5N0wxODIyLjUxNSw4NjYuNjYyTDE4MjIuNTE1LDg2Ny4xNUwxODIzLjAwMyw4NjcuODgzTDE4MjMuMDAzLDg3MC4zMjRMMTgyMi41MTUsODcyLjAzM0wxODIyLjc1OSw4NzMuMjU0TDE4MjIuNTE1LDg3NC40NzVDMTgyMi41MTUsODc0LjU1NiAxODIyLjU5Nyw4NzUuNjE0IDE4MjIuNzU5LDg3Ny42NDhDMTgyMi43NTksODc3Ljg5MyAxODIyLjY3OCw4NzguODY5IDE4MjIuNTE1LDg4MC41NzhMMTgyMi43NTksODgxLjA2NkMxODIyLjU5Nyw4ODEuMzUxIDE4MjIuNTE1LDg4MS42NzcgMTgyMi41MTUsODgyLjA0M0wxODIyLjUxNSw4ODIuNzc1QzE4MjIuODQxLDg4My45MTUgMTgyMy4wMDMsODg0LjU2NiAxODIzLjAwMyw4ODQuNzI4QzE4MjMuMDAzLDg4NS4yNTcgMTgyMi43NTksODg1LjgyNyAxODIyLjI3MSw4ODYuNDM3TDE4MjIuMjcxLDg4Ni45MjZDMTgyMi41OTcsODg4LjUxMyAxODIyLjc1OSw4ODkuNDA4IDE4MjIuNzU5LDg4OS42MTFMMTgyMi4yNzEsODkwLjM0NEwxODIyLjI3MSw4OTEuMDc2QzE4MjIuMjcxLDg5MS40NDIgMTgyMi4zNTIsODkxLjc2OCAxODIyLjUxNSw4OTIuMDUzQzE4MjIuMzUyLDg5Mi4zMzggMTgyMi4yNzEsODkyLjY2MyAxODIyLjI3MSw4OTMuMDI5QzE4MjIuNzU5LDg5Ni4wODEgMTgyMy4wMDMsODk4LjExNiAxODIzLjAwMyw4OTkuMTMzQzE4MjIuNTE1LDg5OS45MDYgMTgyMi4yNzEsOTAwLjk2NCAxODIyLjI3MSw5MDIuMzA3QzE4MjIuNTk3LDkwMi4zNDcgMTgyMi43NTksOTAyLjUxIDE4MjIuNzU5LDkwMi43OTVMMTgyMi43NTksOTAzLjAzOUwxODIyLjI3MSw5MDMuNzcxQzE4MjIuMjcxLDkwNC4zIDE4MjIuNTE1LDkwNC44NyAxODIzLjAwMyw5MDUuNDhMMTgyMy4wMDMsOTA1Ljk2OUMxODIyLjY3OCw5MDcuMTA4IDE4MjIuNTE1LDkwNy43NTkgMTgyMi41MTUsOTA3LjkyMkwxODIyLjUxNSw5MDguODk4QzE4MjIuNTE1LDkwOS4zNDYgMTgyMi42NzgsOTA5LjgzNCAxODIzLjAwMyw5MTAuMzYzQzE4MjMuMDAzLDkxMC43NyAxODIyLjkyMiw5MTEuNDIxIDE4MjIuNzU5LDkxMi4zMTZDMTgyMi45MjIsOTE0LjU1NCAxODIzLjAwMyw5MTUuOTM4IDE4MjMuMDAzLDkxNi40NjdDMTgyMi44NDEsOTE4Ljc0NSAxODIyLjc1OSw5MjAuMjEgMTgyMi43NTksOTIwLjg2MUMxODI0LjgzNSw5MjQuMjc5IDE4MjkuMDY2LDkyNS45ODggMTgzNS40NTUsOTI1Ljk4OEMxODM1LjUzNiw5MjUuOTg4IDE4MzUuODYyLDkyNS45MDcgMTgzNi40MzEsOTI1Ljc0NEwxODM4LjE0LDkyNS43NDRDMTgzOC4zMDMsOTI1LjQxOSAxODM4LjM4NCw5MjUuMTc0IDE4MzguMzg0LDkyNS4wMTJDMTgzOC4zODQsOTI0LjYwNSAxODM4LjMwMyw5MjMuOTU0IDE4MzguMTQsOTIzLjA1OUwxODM4LjM4NCw5MjEuMzVDMTgzOC4yMjIsOTE5LjgwMyAxODM4LjE0LDkxOC4yNTcgMTgzOC4xNCw5MTYuNzExTDE4MzguMTQsOTE2LjQ2N0MxODM4LjE0LDkxNi4zMDQgMTgzOC4wNTksOTE2LjIyMyAxODM3Ljg5Niw5MTYuMjIzQzE4MzguMjIyLDkxNS42OTQgMTgzOC4zODQsOTE1LjI4NyAxODM4LjM4NCw5MTUuMDAyQzE4MzguMDU5LDkxNC40NzMgMTgzNy44OTYsOTE0LjA2NiAxODM3Ljg5Niw5MTMuNzgxTDE4MzguMTQsOTEwLjM2M0wxODM3Ljg5Niw5MTAuMzYzQzE4MzguMjIyLDkwOS44MzQgMTgzOC4zODQsOTA5LjM0NiAxODM4LjM4NCw5MDguODk4TDE4MzguMzg0LDkwNi43MDFDMTgzOC4zODQsOTA1Ljg4NyAxODM4LjIyMiw5MDUuNDggMTgzNy44OTYsOTA1LjQ4TDE4MzguMTQsOTA0Ljk5MkMxODM4LjE0LDkwNC40MjMgMTgzOC4wNTksOTAzLjY5IDE4MzcuODk2LDkwMi43OTVDMTgzOC4zODQsOTAxLjk0IDE4MzguNjI4LDkwMS4xMjcgMTgzOC42MjgsOTAwLjM1M0MxODM4LjYyOCw5MDAuMTkxIDE4MzguNTQ3LDkwMC4xMDkgMTgzOC4zODQsOTAwLjEwOUwxODM4LjYyOCw4OTkuNjIxTDE4MzguNjI4LDg5OC44ODlDMTgzOC4zMDMsODk4LjIzOCAxODM4LjA1OSw4OTcuOTEyIDE4MzcuODk2LDg5Ny45MTJMMTgzOC4xNCw4OTcuNDI0TDE4MzguMTQsODk2LjY5MUMxODM4LjE0LDg5Ni41MjkgMTgzOC4wNTksODk2LjQ0NyAxODM3Ljg5Niw4OTYuNDQ3QzE4MzguMzg0LDg5NS4zODkgMTgzOC42MjgsODk0LjY1NyAxODM4LjYyOCw4OTQuMjVMMTgzOC42MjgsODk0LjAwNkMxODM4LjMwMyw4OTMuMzU1IDE4MzguMDU5LDg5My4wMjkgMTgzNy44OTYsODkzLjAyOUMxODM4LjIyMiw4OTIuNTQxIDE4MzguMzg0LDg5MS45NzEgMTgzOC4zODQsODkxLjMyQzE4MzguMzg0LDg5MC42MjkgMTgzOC4zMDMsODg5LjczMyAxODM4LjE0LDg4OC42MzVDMTgzOC4zMDMsODg3Ljk4NCAxODM4LjM4NCw4ODcuNDE0IDE4MzguMzg0LDg4Ni45MjZMMTgzOC4xNCw4ODYuOTI2TDE4MzguMzg0LDg4Ni40MzdMMTgzOC4zODQsODg2LjE5M0MxODM4LjM4NCw4ODUuMDU0IDE4MzguMjIyLDg4NC40ODQgMTgzNy44OTYsODg0LjQ4NEMxODM4LjIyMiw4ODMuOTU1IDE4MzguMzg0LDg4My40NjcgMTgzOC4zODQsODgzLjAyTDE4MzguMzg0LDg4MS4wNjZDMTgzOC4zODQsODgwLjkwNCAxODM4LjIyMiw4ODAuMjUzIDE4MzcuODk2LDg3OS4xMTNDMTgzOC4wMTgsODc4LjEzNyAxODM4LjI2Miw4NzcuNjQ4IDE4MzguNjI4LDg3Ny42NDhDMTgzOC4zMDMsODc2LjgzNSAxODM4LjA1OSw4NzYuNDI4IDE4MzcuODk2LDg3Ni40MjhDMTgzOC4yMjIsODc1LjU3MyAxODM4LjM4NCw4NzQuOTIyIDE4MzguMzg0LDg3NC40NzVDMTgzOC4yMjIsODczLjk4NiAxODM4LjA1OSw4NzMuNzQyIDE4MzcuODk2LDg3My43NDJDMTgzOC4yMjIsODczLjIxMyAxODM4LjM4NCw4NzIuODA2IDE4MzguMzg0LDg3Mi41MjFMMTgzOC4xNCw4NzEuNTQ1TDE4MzguMzg0LDg3MS4wNTdMMTgzNy44OTYsODY5LjgzNkMxODM4LjAxOCw4NjkuMTg1IDE4MzguMTgxLDg2OC44NTkgMTgzOC4zODQsODY4Ljg1OUwxODM4LjE0LDg2Ny44ODNMMTgzOC4zODQsODY1LjQ0MUMxODM4LjIyMiw4NjQuOTUzIDE4MzguMDU5LDg2NC43MDkgMTgzNy44OTYsODY0LjcwOUwxODM4LjE0LDg2MS43NzlMMTgzOC4xNCw4NTguNjA1QzE4MzguMTQsODU4LjAzNiAxODM4LjIyMiw4NTcuMzAzIDE4MzguMzg0LDg1Ni40MDhDMTgzOC4yNjIsODU1Ljc1NyAxODM4LjA5OSw4NTUuNDMyIDE4MzcuODk2LDg1NS40MzJMMTgzOC4zODQsODU0LjQ1NUMxODM4LjA1OSw4NTMuOTI2IDE4MzcuODk2LDg1My40MzggMTgzNy44OTYsODUyLjk5TDE4MzcuODk2LDg1Mi43NDZDMTgzNy44OTYsODUyLjU4MyAxODM4LjA1OSw4NTEuOTMyIDE4MzguMzg0LDg1MC43OTNMMTgzNy40MDgsODUwLjc5M0MxODM3LjI4Niw4NTAuNzkzIDE4MzYuNjM1LDg1MC42MyAxODM1LjQ1NSw4NTAuMzA1TDE4MzQuNDc4LDg1MS4wMzdaTTE4NDkuNjE1LDg1MS4yODFDMTg0OC4zMTMsODUwLjk1NiAxODQ2LjkyOSw4NTAuNzkzIDE4NDUuNDY0LDg1MC43OTNDMTg0NC44MTMsODUxLjUyNSAxODQ0LjQ4OCw4NTEuOTMyIDE4NDQuNDg4LDg1Mi4wMTRDMTg0NC41MjksODUzLjE1MyAxODQ0LjY5MSw4NTMuNzIzIDE4NDQuOTc2LDg1My43MjNDMTg0NC42NTEsODU0LjIxMSAxODQ0LjQ4OCw4NTQuNzgxIDE4NDQuNDg4LDg1NS40MzJDMTg0NC41MjksODU2LjczNCAxODQ0LjY5MSw4NTcuMzg1IDE4NDQuOTc2LDg1Ny4zODVMMTg0NC43MzIsODU3Ljg3M0wxODQ0LjczMiw4NTguNjA1QzE4NDQuNzMyLDg1OC43NjggMTg0NC44MTMsODU4Ljg1IDE4NDQuOTc2LDg1OC44NUwxODQ0LjQ4OCw4NjAuNTU5QzE4NDQuOTc2LDg2MS4zNzIgMTg0NS4yMiw4NjIuMTg2IDE4NDUuMjIsODYzTDE4NDUuMjIsODYzLjQ4OEwxODQ4LjM5NCw4NjMuNDg4QzE4NDkuMDQ1LDg2NC4xMzkgMTg1MS4zMjQsODY0LjQ2NSAxODU1LjIzLDg2NC40NjVDMTg1NS4yMyw4NjQuODMxIDE4NTYuMjA3LDg2NS4yMzggMTg1OC4xNiw4NjUuNjg2QzE4NjAuNDc5LDg2Ny41MTcgMTg2MS43ODEsODY4Ljk4MSAxODYyLjA2Niw4NzAuMDhDMTg2MS45MDMsODcwLjk3NSAxODYxLjgyMiw4NzEuNjI2IDE4NjEuODIyLDg3Mi4wMzNDMTg2MS44MjIsODcyLjE5NiAxODYxLjkwMyw4NzIuNDQgMTg2Mi4wNjYsODcyLjc2NkMxODYxLjkwMyw4NzMuMDUgMTg2MS44MjIsODczLjM3NiAxODYxLjgyMiw4NzMuNzQyTDE4NjEuODIyLDg3NC40NzVDMTg2MS44MjIsODc0LjggMTg2MS45ODUsODc0Ljk2MyAxODYyLjMxLDg3NC45NjNMMTg2Mi4wNjYsODc2LjE4NEMxODYyLjEwNyw4NzcuNDg2IDE4NjIuMjY5LDg3OC4xMzcgMTg2Mi41NTQsODc4LjEzN0MxODYyLjIyOSw4NzguNjY2IDE4NjIuMDY2LDg3OS4xNTQgMTg2Mi4wNjYsODc5LjYwMkwxODYyLjMxLDg4MC44MjJDMTg2MS45ODUsODgxLjQ3MyAxODYxLjgyMiw4ODIuMzY4IDE4NjEuODIyLDg4My41MDhMMTg2MS44MjIsODg0LjQ4NEMxODYxLjgyMiw4ODYuMTEyIDE4NjIuMDY2LDg4Ny43NCAxODYyLjU1NCw4ODkuMzY3TDE4NjIuNTU0LDg5MC41ODhDMTg2Mi4yMjksODkxLjcyNyAxODYyLjA2Niw4OTIuMzc4IDE4NjIuMDY2LDg5Mi41NDFMMTg2Mi4wNjYsODkzLjAyOUMxODYyLjA2Niw4OTMuMTkyIDE4NjIuMTQ3LDg5My4yNzMgMTg2Mi4zMSw4OTMuMjczQzE4NjEuODIyLDg5NS45MTggMTg2MS41NzgsODk3LjU0NiAxODYxLjU3OCw4OTguMTU2QzE4NjEuODIyLDg5OC4xNTYgMTg2Mi4wNjYsODk4LjQgMTg2Mi4zMSw4OTguODg5TDE4NjEuODIyLDg5OS42MjFMMTg2MS44MjIsODk5Ljg2NUMxODYxLjgyMiw5MDAuMTkxIDE4NjIuMDY2LDkwMS4wMDUgMTg2Mi41NTQsOTAyLjMwN0MxODYxLjgyMiw5MDYuMzc2IDE4NjAuNzY0LDkwOC40MSAxODU5LjM4LDkwOC40MUMxODU5LjM4LDkwOS4zODcgMTg1OC43MjksOTA5Ljg3NSAxODU3LjQyNyw5MDkuODc1QzE4NTcuNDI3LDkxMC43NyAxODU2LjYxMyw5MTEuNDIxIDE4NTQuOTg2LDkxMS44MjhDMTg1NC45ODYsOTExLjk5MSAxODU0LjgyMyw5MTIuMDcyIDE4NTQuNDk4LDkxMi4wNzJDMTg1My42MDIsOTExLjkwOSAxODUyLjk1MSw5MTEuODI4IDE4NTIuNTQ0LDkxMS44MjhDMTg1Mi41NDQsOTEyLjMxNiAxODUyLjIxOSw5MTIuNTYxIDE4NTEuNTY4LDkxMi41NjFMMTg0OS4zNzEsOTEyLjMxNkMxODQ4Ljg0Miw5MTIuNjQyIDE4NDguMzUzLDkxMi44MDUgMTg0Ny45MDYsOTEyLjgwNUwxODQ1LjIyLDkxMi44MDVDMTg0NC44OTUsOTEyLjg0NSAxODQ0LjczMiw5MTMuMDA4IDE4NDQuNzMyLDkxMy4yOTNMMTg0NC43MzIsOTE0LjI3QzE4NDQuNzMyLDkxNC40MzIgMTg0NC44MTMsOTE0LjUxNCAxODQ0Ljk3Niw5MTQuNTE0TDE4NDQuNzMyLDkxNS4wMDJDMTg0NC44MTMsOTE2Ljc5MiAxODQ0Ljk3Niw5MTcuNjg3IDE4NDUuMjIsOTE3LjY4N0wxODQ0Ljk3Niw5MTguMTc2TDE4NDQuOTc2LDkxOS4zOTZDMTg0NC45NzYsOTE5LjU1OSAxODQ1LjA1OCw5MTkuNjQxIDE4NDUuMjIsOTE5LjY0MUMxODQ0Ljg5NSw5MjAuMTcgMTg0NC43MzIsOTIwLjU3NiAxODQ0LjczMiw5MjAuODYxQzE4NDUuMDU4LDkyMS4zOSAxODQ1LjIyLDkyMS44NzkgMTg0NS4yMiw5MjIuMzI2TDE4NDQuNDg4LDkyNC4yNzlDMTg0NC40ODgsOTI1LjA5MyAxODQ1LjcwOSw5MjUuNTgxIDE4NDguMTUsOTI1Ljc0NEMxODQ4LjE1LDkyNS45MDcgMTg0OC4yMzEsOTI1Ljk4OCAxODQ4LjM5NCw5MjUuOTg4QzE4NDkuMjQ5LDkyNS45ODggMTg0OS43MzcsOTI1Ljc0NCAxODQ5Ljg1OSw5MjUuMjU2TDE4NTAuMzQ3LDkyNS41QzE4NTUuMTg5LDkyNS4wMTIgMTg1OC4zNjMsOTI0LjUyMyAxODU5Ljg2OSw5MjQuMDM1QzE4NjIuMTQ3LDkyNC4wMzUgMTg2NC4yNjMsOTIzLjA1OSAxODY2LjIxNiw5MjEuMTA1QzE4NjcuODQ0LDkyMC45MDIgMTg3MC43NzQsOTE4LjYyMyAxODc1LjAwNSw5MTQuMjdDMTg3NS4wMDUsOTEzLjQ5NiAxODc1LjgxOSw5MTEuODY5IDE4NzcuNDQ3LDkwOS4zODdDMTg3Ny40NDcsOTA4LjM2OSAxODc3LjY5MSw5MDUuODQ3IDE4NzguMTc5LDkwMS44MThMMTg3OC4xNzksOTAxLjU3NEwxODc3LjY5MSw5MDAuODQyTDE4NzcuNjkxLDkwMC41OThDMTg3OC4xNzksODk5Ljk4NyAxODc4LjQyMyw4OTkuNDE4IDE4NzguNDIzLDg5OC44ODlDMTg3OC40MjMsODk4LjM2IDE4NzguMTc5LDg5Ny42MjcgMTg3Ny42OTEsODk2LjY5MUMxODc4LjE3OSw4OTQuOTAxIDE4NzguNDIzLDg5My45MjQgMTg3OC40MjMsODkzLjc2MkMxODc3LjkzNSw4OTMuMjMzIDE4NzcuNjkxLDg5Mi44MjYgMTg3Ny42OTEsODkyLjU0MUwxODc4LjQyMyw4OTEuMzJMMTg3Ny42OTEsODg4Ljg3OUwxODc3LjY5MSw4ODguMTQ2TDE4NzguNDIzLDg4Ny4xN0wxODc4LjQyMyw4ODIuNTMxQzE4NzguNDIzLDg4Mi4wNDMgMTg3OC4xNzksODgxLjM5MiAxODc3LjY5MSw4ODAuNTc4TDE4NzguNDIzLDg3OS4zNTdMMTg3OC4xNzksODc3LjE2QzE4NzguMzQyLDg3Ni4yNjUgMTg3OC40MjMsODc1LjUzMyAxODc4LjQyMyw4NzQuOTYzQzE4NzguMTc5LDg3NC45NjMgMTg3Ny45MzUsODc0LjcxOSAxODc3LjY5MSw4NzQuMjNMMTg3Ny45MzUsODcxLjMwMUMxODc3LjkzNSw4NzEuMTM4IDE4NzcuODU0LDg3MC44OTQgMTg3Ny42OTEsODcwLjU2OEMxODc3Ljg1NCw4NzAuMjg0IDE4NzcuOTM1LDg2OS45NTggMTg3Ny45MzUsODY5LjU5MkwxODc3LjkzNSw4NjkuMzQ4QzE4NzcuNzMyLDg2Ny44NDIgMTg3Ny4yNDMsODY2LjcwMyAxODc2LjQ3LDg2NS45M0wxODc2LjcxNCw4NjQuNDY1QzE4NzUuNDk0LDg2My41MjkgMTg3NC4xMSw4NjEuNzM5IDE4NzIuNTY0LDg1OS4wOTRDMTg3MS4yMjEsODU5LjA5NCAxODcwLjAwMSw4NTguMTE3IDE4NjguOTAyLDg1Ni4xNjRDMTg2Ny45MjUsODU1LjgzOSAxODY2LjM3OSw4NTQuOTQzIDE4NjQuMjYzLDg1My40NzhDMTg2My43MzQsODUzLjQ3OCAxODYyLjgzOSw4NTMuMTUzIDE4NjEuNTc4LDg1Mi41MDJDMTg2MS4wODksODUyLjUwMiAxODU5LjcwNiw4NTIuMDE0IDE4NTcuNDI3LDg1MS4wMzdDMTg1Ny4wMiw4NTEuMDM3IDE4NTUuOCw4NTAuOTU2IDE4NTMuNzY1LDg1MC43OTNDMTg1My42NDMsODUwLjc5MyAxODUzLjE1NSw4NTAuODc0IDE4NTIuMyw4NTEuMDM3QzE4NTEuNzcxLDg1MC43MTIgMTg1MS4yODMsODUwLjU0OSAxODUwLjgzNSw4NTAuNTQ5TDE4NTAuNTkxLDg1MC41NDlDMTg0OS45NCw4NTAuODc0IDE4NDkuNjE1LDg1MS4xMTggMTg0OS42MTUsODUxLjI4MVoiIHN0eWxlPSJmaWxsOnJnYigxMjgsMTI4LDEyOCk7ZmlsbC1ydWxlOm5vbnplcm87Ii8+CiAgICAgICAgICAgIDxwYXRoIGQ9Ik0xODg5LjM0OSw4NDQuNjg5QzE4OTAuMTIyLDg0NS4wMTUgMTg5MS4wOTgsODQ1LjE3OCAxODkyLjI3OCw4NDUuMTc4QzE4OTIuNDgyLDg0NS4xNzggMTg5My4yOTYsODQ1LjA5NiAxODk0LjcyLDg0NC45MzRDMTg5NS4zNzEsODQ1LjA1NiAxODk1LjY5Niw4NDUuMjE4IDE4OTUuNjk2LDg0NS40MjJDMTg5Ni44MzYsODQ1LjI1OSAxODk3LjU2OCw4NDUuMDk2IDE4OTcuODk0LDg0NC45MzRMMTg5OS42MDMsODQ1LjE3OEMxOTAwLjAwOSw4NDUuMTc4IDE5MDAuNjYxLDg0NS4wOTYgMTkwMS41NTYsODQ0LjkzNEMxOTAyLjQxLDg0NS4wOTYgMTkwMy4yMjQsODQ1LjE3OCAxOTAzLjk5Nyw4NDUuMTc4QzE5MDUuMjk5LDg0NS4xNzggMTkwNS45NSw4NDUuMDE1IDE5MDUuOTUsODQ0LjY4OUMxOTA2LjU2MSw4NDUuMDE1IDE5MDcuMjkzLDg0NS4xNzggMTkwOC4xNDgsODQ1LjE3OEwxOTA4LjYzNiw4NDQuOTM0TDE5MDkuMTI0LDg0NS4xNzhDMTkwOS43NzUsODQ1LjA1NiAxOTEwLjEwMSw4NDQuODkzIDE5MTAuMTAxLDg0NC42ODlMMTkxMS4zMjEsODQ0LjkzNEwxOTEyLjI5OCw4NDQuOTM0QzE5MTMuMTEyLDg0NC45MzQgMTkxNC4zMzIsODQ1LjAxNSAxOTE1Ljk2LDg0NS4xNzhMMTkxNS45Niw4NDQuOTM0TDE5MTYuNDQ4LDg0NS4xNzhDMTkxNy4yNjIsODQ1LjE3OCAxOTE3LjY2OSw4NDUuMDE1IDE5MTcuNjY5LDg0NC42ODlDMTkxOC42NDYsODQ1LjAxNSAxOTE5Ljg2Niw4NDUuMTc4IDE5MjEuMzMxLDg0NS4xNzhDMTkyMS44MTksODQ1LjAxNSAxOTIyLjA2NCw4NDQuODUyIDE5MjIuMDY0LDg0NC42ODlDMTkyMi41OTIsODQ1LjAxNSAxOTIzLjA4MSw4NDUuMTc4IDE5MjMuNTI4LDg0NS4xNzhMMTkyMy43NzMsODQ1LjE3OEwxOTI1LjIzNyw4NDQuOTM0QzE5MjUuNTIyLDg0NS4wOTYgMTkyNS45MjksODQ1LjE3OCAxOTI2LjQ1OCw4NDUuMTc4TDE5MjcuNDM1LDg0NC42ODlDMTkyOC44MTgsODQ0Ljg1MiAxOTI5Ljk1Nyw4NDQuOTM0IDE5MzAuODUzLDg0NC45MzRDMTkzMS4wMTUsODQ0LjkzNCAxOTMxLjA5Nyw4NDQuODUyIDE5MzEuMDk3LDg0NC42ODlDMTkzMS43NDgsODQ1LjAxNSAxOTMyLjY0Myw4NDUuMTc4IDE5MzMuNzgyLDg0NS4xNzhMMTkzNC43NTksODQ1LjE3OEMxOTM0LjkyMiw4NDUuMTc4IDE5MzUuMDAzLDg0NS4wOTYgMTkzNS4wMDMsODQ0LjkzNEwxOTM1LjQ5MSw4NDUuMTc4TDE5MzcuNjg5LDg0NS4xNzhDMTkzOC41MDIsODQ1LjE3OCAxOTM4LjkwOSw4NDUuMDE1IDE5MzguOTA5LDg0NC42ODlMMTkzOS44ODYsODQ1LjE3OEMxOTQxLjE4OCw4NDUuMDU2IDE5NDEuODM5LDg0NC44OTMgMTk0MS44MzksODQ0LjY4OUMxOTQyLjU3MSw4NDUuMDE1IDE5NDMuMzg1LDg0NS4xNzggMTk0NC4yOCw4NDUuMTc4TDE5NDQuMjgsODQ0LjkzNEwxOTQ0Ljc2OSw4NDUuMTc4TDE5NDUuNTAxLDg0NS4xNzhDMTk0NS42NjQsODQ1LjE3OCAxOTQ1Ljc0NSw4NDUuMDk2IDE5NDUuNzQ1LDg0NC45MzRMMTk0Ni4yMzMsODQ1LjE3OEwxOTQ3LjQ1NCw4NDUuMTc4QzE5NDguMjY4LDg0NS4xNzggMTk0OC42NzUsODQ1LjAxNSAxOTQ4LjY3NSw4NDQuNjg5QzE5NDkuMjA0LDg0NS4wMTUgMTk0OS42OTIsODQ1LjE3OCAxOTUwLjE0LDg0NS4xNzhMMTk1MC44NzIsODQ1LjE3OEMxOTUxLjY4Niw4NDUuMTc4IDE5NTIuMDkzLDg0NS4wMTUgMTk1Mi4wOTMsODQ0LjY4OUMxOTU0LjIwOSw4NDUuMDU2IDE5NTUuMjY3LDg0NS4zIDE5NTUuMjY3LDg0NS40MjJDMTk1Ni4wOCw4NDUuMDk2IDE5NTYuNDg3LDg0NC44NTIgMTk1Ni40ODcsODQ0LjY4OUwxOTU2Ljk3Niw4NDQuOTM0TDE5NTcuNzA4LDg0NC45MzRDMTk1Ny44NzEsODQ0LjkzNCAxOTU3Ljk1Miw4NDQuODUyIDE5NTcuOTUyLDg0NC42ODlDMTk1OC4zNTksODQ0LjY4OSAxOTU5LjAxLDg0NS4zNCAxOTU5LjkwNSw4NDYuNjQzQzE5NTkuNTgsODQ3LjE3MiAxOTU5LjQxNyw4NDcuNTc4IDE5NTkuNDE3LDg0Ny44NjNDMTk1OS41OCw4NDguMzUyIDE5NTkuNzQzLDg0OC41OTYgMTk1OS45MDUsODQ4LjU5NkMxOTU5LjQxNyw4NDkuNDA5IDE5NTkuMTczLDg1MC4wNjEgMTk1OS4xNzMsODUwLjU0OUMxOTU5LjIxNCw4NTEuMiAxOTU5LjM3Niw4NTEuNTI1IDE5NTkuNjYxLDg1MS41MjVDMTk1OS4zMzYsODUyLjA1NCAxOTU5LjE3Myw4NTIuNTQzIDE5NTkuMTczLDg1Mi45OUMxOTU5LjE3Myw4NTMuODA0IDE5NTkuMzM2LDg1NC4yMTEgMTk1OS42NjEsODU0LjIxMUMxOTU5LjMzNiw4NTQuNjk5IDE5NTkuMTczLDg1NS4yNjkgMTk1OS4xNzMsODU1LjkyQzE5NTkuMjE0LDg1Ny4yMjIgMTk1OS4zNzYsODU3Ljg3MyAxOTU5LjY2MSw4NTcuODczTDE5NTkuNDE3LDg1OC4zNjFMMTk1OS40MTcsODU5LjA5NEMxOTU5LjQxNyw4NTkuMjU2IDE5NTkuNDk4LDg1OS4zMzggMTk1OS42NjEsODU5LjMzOEwxOTU5LjE3Myw4NjEuMDQ3QzE5NTkuNjYxLDg2MS44NjEgMTk1OS45MDUsODYyLjY3NCAxOTU5LjkwNSw4NjMuNDg4QzE5NTkuOTA1LDg2My45NzcgMTk1OS42NjEsODY1LjExNiAxOTU5LjE3Myw4NjYuOTA2TDE5NTkuMTczLDg2Ny4xNUMxOTU5LjE3Myw4NjcuMzEzIDE5NTkuMjU0LDg2Ny4zOTUgMTk1OS40MTcsODY3LjM5NUMxOTU5LjI1NCw4NjcuNzIgMTk1OS4xNzMsODY3Ljk2NCAxOTU5LjE3Myw4NjguMTI3QzE5NTkuNTM5LDg2OS45MTcgMTk1OS43ODMsODcwLjgxMiAxOTU5LjkwNSw4NzAuODEyTDE5NTkuMTczLDg3Mi4wMzNDMTk1OS40MTcsODczLjk4NiAxOTU5LjY2MSw4NzQuOTYzIDE5NTkuOTA1LDg3NC45NjNDMTk1OS41OCw4NzUuNzc3IDE5NTkuNDE3LDg3Ni40MjggMTk1OS40MTcsODc2LjkxNkMxOTU5LjQxNyw4NzYuOTk3IDE5NTkuNTgsODc3Ljg5MyAxOTU5LjkwNSw4NzkuNjAyQzE5NTkuNTgsODgwLjEzMSAxOTU5LjQxNyw4ODAuNTM3IDE5NTkuNDE3LDg4MC44MjJDMTk1OS43NDMsODgxLjM1MSAxOTU5LjkwNSw4ODEuODM5IDE5NTkuOTA1LDg4Mi4yODdDMTk1OS40MTcsODgzLjgzMyAxOTU5LjE3Myw4ODQuODEgMTk1OS4xNzMsODg1LjIxN0wxOTU5LjQxNyw4ODUuMjE3TDE5NTkuMTczLDg4NS43MDVMMTk1OS4xNzMsODg2LjE5M0MxOTU5LjIxNCw4ODcuMTI5IDE5NTkuNDU4LDg4OC4wMjQgMTk1OS45MDUsODg4Ljg3OUMxOTU5LjU4LDg4OS41MyAxOTU5LjQxNyw4OTAuNDI1IDE5NTkuNDE3LDg5MS41NjRMMTk1OS40MTcsODkzLjUxOEMxOTU5LjQxNyw4OTMuNjggMTk1OS40OTgsODkzLjc2MiAxOTU5LjY2MSw4OTMuNzYyTDE5NTkuNDE3LDg5NC4yNUwxOTU5LjQxNyw4OTQuNDk0QzE5NTkuNDU4LDg5NS4zMDggMTk1OS42Miw4OTUuNzE1IDE5NTkuOTA1LDg5NS43MTVMMTk1OS42NjEsODk2LjIwM0wxOTU5LjY2MSw4OTcuOTEyQzE5NTkuNjYxLDg5OC4wNzUgMTk1OS43NDMsODk4LjE1NiAxOTU5LjkwNSw4OTguMTU2TDE5NTkuNDE3LDg5OS4xMzNMMTk1OS42NjEsOTAwLjM1M0MxOTU5LjMzNiw5MDIuNzk1IDE5NTkuMTczLDkwNC41ODUgMTk1OS4xNzMsOTA1LjcyNUwxOTU5LjQxNyw5MDUuNzI1TDE5NTkuMTczLDkwNi4yMTNDMTk1OS4yOTUsOTA2Ljg2NCAxOTU5LjQ1OCw5MDcuMTg5IDE5NTkuNjYxLDkwNy4xODlDMTk1OS4zMzYsOTA3LjcxOCAxOTU5LjE3Myw5MDguMjA3IDE5NTkuMTczLDkwOC42NTRDMTk1OS40OTgsOTA5LjQ2OCAxOTU5Ljc0Myw5MDkuODc1IDE5NTkuOTA1LDkwOS44NzVDMTk1OS41OCw5MTAuNDA0IDE5NTkuNDE3LDkxMC44OTIgMTk1OS40MTcsOTExLjM0TDE5NTkuNDE3LDkxMi44MDVDMTk1OS40MTcsOTEyLjk2NyAxOTU5LjQ5OCw5MTMuMDQ5IDE5NTkuNjYxLDkxMy4wNDlMMTk1OS40MTcsOTEzLjUzN0wxOTU5LjQxNyw5MTQuNzU4QzE5NTkuNDE3LDkxNC45MjEgMTk1OS40OTgsOTE1LjAwMiAxOTU5LjY2MSw5MTUuMDAyTDE5NTkuNDE3LDkxNS40OUMxOTU5LjQ5OCw5MTcuMjgxIDE5NTkuNjYxLDkxOC4xNzYgMTk1OS45MDUsOTE4LjE3NkwxOTU5LjY2MSw5MTguNjY0TDE5NTkuNjYxLDkxOS44ODVDMTk1OS42NjEsOTIwLjA0OCAxOTU5Ljc0Myw5MjAuMTI5IDE5NTkuOTA1LDkyMC4xMjlDMTk1OS41OCw5MjAuNjU4IDE5NTkuNDE3LDkyMS4wNjUgMTk1OS40MTcsOTIxLjM1QzE5NTkuNzQzLDkyMS44NzkgMTk1OS45MDUsOTIyLjM2NyAxOTU5LjkwNSw5MjIuODE0QzE5NTkuOTA1LDkyMy4xNCAxOTU5LjY2MSw5MjMuNzEgMTk1OS4xNzMsOTI0LjUyM0MxOTU5LjM3Niw5MjUuNjYzIDE5NTkuNjIsOTI2LjIzMiAxOTU5LjkwNSw5MjYuMjMyTDE5NTkuMTczLDkyOC40M0MxOTU5LjI5NSw5MjkuMDgxIDE5NTkuNDU4LDkyOS40MDYgMTk1OS42NjEsOTI5LjQwNkMxOTU5LjY2MSw5MzAuMTc5IDE5NTguNjg1LDkzMC44MyAxOTU2LjczMSw5MzEuMzU5TDE5NTMuMzE0LDkzMC42MjdDMTk1Mi4wMTEsOTMwLjc5IDE5NTEuMzYsOTMxLjAzNCAxOTUxLjM2LDkzMS4zNTlDMTk1MC44MzEsOTMxLjAzNCAxOTUwLjM0Myw5MzAuODcxIDE5NDkuODk2LDkzMC44NzFDMTk0OS43MzMsOTMwLjg3MSAxOTQ5LjY1MSw5MzAuOTUyIDE5NDkuNjUxLDkzMS4xMTVMMTk0OC42NzUsOTMwLjYyN0MxOTQ3LjY5OCw5MzAuNzQ5IDE5NDcuMjEsOTMwLjkxMiAxOTQ3LjIxLDkzMS4xMTVMMTk0Ni43MjIsOTMwLjg3MUwxOTQ2LjQ3OCw5MzAuODcxQzE5NDUuNjY0LDkzMC45MTIgMTk0NS4yNTcsOTMxLjA3NSAxOTQ1LjI1Nyw5MzEuMzU5QzE5NDQuNzI4LDkzMS4wMzQgMTk0NC4yNCw5MzAuODcxIDE5NDMuNzkyLDkzMC44NzFDMTk0My42MjksOTMwLjg3MSAxOTQzLjU0OCw5MzAuOTUyIDE5NDMuNTQ4LDkzMS4xMTVDMTk0Mi43MzQsOTMwLjc5IDE5NDIuMDgzLDkzMC42MjcgMTk0MS41OTUsOTMwLjYyN0wxOTQwLjYxOCw5MzEuMTE1TDE5MzguNDIxLDkzMC44NzFMMTkzNy4yLDkzMS4xMTVMMTkzNS43MzUsOTMwLjg3MUMxOTM1LjI0Nyw5MzEuMDM0IDE5MzUuMDAzLDkzMS4xOTcgMTkzNS4wMDMsOTMxLjM1OUwxOTM0LjUxNSw5MzEuMTE1TDE5MzIuMzE3LDkzMS4xMTVDMTkzMi4xNTUsOTMxLjExNSAxOTMyLjA3Myw5MzEuMTk3IDE5MzIuMDczLDkzMS4zNTlDMTkzMS41NDQsOTMxLjAzNCAxOTMxLjA1Niw5MzAuODcxIDE5MzAuNjA4LDkzMC44NzFMMTkzMC4zNjQsOTMwLjg3MUMxOTMwLjIwMiw5MzAuODcxIDE5MzAuMTIsOTMwLjk1MiAxOTMwLjEyLDkzMS4xMTVMMTkyOS42MzIsOTMwLjg3MUMxOTI5LjEwMyw5MzAuODcxIDE5MjguNjk2LDkzMC45NTIgMTkyOC40MTEsOTMxLjExNUwxOTI2Ljk0Niw5MzAuODcxTDE5MjUuNDgxLDkzMC44NzFDMTkyNS4xMTUsOTMwLjg3MSAxOTI0Ljc5LDkzMC45NTIgMTkyNC41MDUsOTMxLjExNUMxOTI0LjIyLDkzMC45NTIgMTkyMy44OTUsOTMwLjg3MSAxOTIzLjUyOCw5MzAuODcxTDE5MjIuMzA4LDkzMC44NzFDMTkyMi4xNDUsOTMwLjg3MSAxOTIyLjA2NCw5MzAuOTUyIDE5MjIuMDY0LDkzMS4xMTVDMTkyMS43MzgsOTMwLjk1MiAxOTIxLjQ5NCw5MzAuODcxIDE5MjEuMzMxLDkzMC44NzFDMTkyMC40MzYsOTMwLjg3MSAxOTE5LjI5Nyw5MzAuNzkgMTkxNy45MTMsOTMwLjYyN0MxOTE1Ljk2LDkzMC43OSAxOTE0Ljk4Myw5MzEuMDM0IDE5MTQuOTgzLDkzMS4zNTlDMTkxNC40NTQsOTMxLjAzNCAxOTEzLjk2Niw5MzAuODcxIDE5MTMuNTE5LDkzMC44NzFMMTkxMS4zMjEsOTMwLjg3MUMxOTExLjE1OSw5MzAuODcxIDE5MTEuMDc3LDkzMC45NTIgMTkxMS4wNzcsOTMxLjExNUMxOTEwLjc1Miw5MzAuOTUyIDE5MTAuMDE5LDkzMC43OSAxOTA4Ljg4LDkzMC42MjdDMTkwNy40NTYsOTMwLjc5IDE5MDYuMjM1LDkzMC44NzEgMTkwNS4yMTgsOTMwLjg3MUwxOTA0LjQ4NSw5MzAuODcxQzE5MDQuMzIzLDkzMC44NzEgMTkwNC4yNDEsOTMwLjk1MiAxOTA0LjI0MSw5MzEuMTE1QzE5MDMuOTU2LDkzMC45NTIgMTkwMi45OCw5MzAuNzkgMTkwMS4zMTIsOTMwLjYyN0MxOTAwLjMzNSw5MzAuODcxIDE4OTkuODQ3LDkzMS4xMTUgMTg5OS44NDcsOTMxLjM1OUwxODk4LjEzOCw5MzEuMTE1TDE4OTUuNjk2LDkzMS4xMTVMMTg5NS4yMDgsOTMxLjM1OUMxODk1LjIwOCw5MzEuMjM3IDE4OTQuOTY0LDkzMC45OTMgMTg5NC40NzYsOTMwLjYyN0MxODk0LjA2OSw5MzAuODcxIDE4OTMuMTc0LDkzMS4xMTUgMTg5MS43OSw5MzEuMzU5TDE4OTAuNTY5LDkzMC42MjdMMTg5MC4zMjUsOTMwLjYyN0MxODg5LjY3NCw5MzAuOTUyIDE4ODkuMzQ5LDkzMS4xOTcgMTg4OS4zNDksOTMxLjM1OUMxODg4LjgyLDkzMS4wMzQgMTg4OC4zMzEsOTMwLjg3MSAxODg3Ljg4NCw5MzAuODcxTDE4ODcuODg0LDkzMS4xMTVMMTg4Ny4zOTYsOTMwLjg3MUwxODg2LjY2Myw5MzAuODcxTDE4ODYuMTc1LDkzMS4xMTVDMTg4NS42ODcsOTMwLjM4MyAxODg1LjQ0Miw5MjkuODEzIDE4ODUuNDQyLDkyOS40MDZDMTg4NS42MDUsOTI3LjM3MiAxODg1LjY4Nyw5MjYuMTUxIDE4ODUuNjg3LDkyNS43NDRDMTg4NS42ODcsOTI0LjkzIDE4ODUuNTI0LDkyNC41MjMgMTg4NS4xOTgsOTI0LjUyM0MxODg1LjUyNCw5MjMuODcyIDE4ODUuNjg3LDkyMy4zMDMgMTg4NS42ODcsOTIyLjgxNEwxODg1LjQ0Miw5MjIuODE0TDE4ODUuNjg3LDkyMi4zMjZDMTg4NS42ODcsOTIxLjc1NiAxODg1LjYwNSw5MjEuMDI0IDE4ODUuNDQyLDkyMC4xMjlMMTg4NS42ODcsOTE4LjQyQzE4ODUuNTI0LDkxNi44NzQgMTg4NS40NDIsOTE1LjMyNyAxODg1LjQ0Miw5MTMuNzgxTDE4ODUuNDQyLDkxMy41MzdDMTg4NS40NDIsOTEzLjM3NCAxODg1LjM2MSw5MTMuMjkzIDE4ODUuMTk4LDkxMy4yOTNDMTg4NS41MjQsOTEyLjc2NCAxODg1LjY4Nyw5MTIuMzU3IDE4ODUuNjg3LDkxMi4wNzJDMTg4NS4zNjEsOTExLjU0MyAxODg1LjE5OCw5MTEuMTM2IDE4ODUuMTk4LDkxMC44NTJMMTg4NS40NDIsOTA3LjQzNEwxODg1LjE5OCw5MDcuNDM0QzE4ODUuNTI0LDkwNi45MDUgMTg4NS42ODcsOTA2LjQxNiAxODg1LjY4Nyw5MDUuOTY5TDE4ODUuNjg3LDkwMy43NzFDMTg4NS42ODcsOTAyLjk1OCAxODg1LjUyNCw5MDIuNTUxIDE4ODUuMTk4LDkwMi41NTFMMTg4NS40NDIsOTAyLjA2MkMxODg1LjQ0Miw5MDEuNDkzIDE4ODUuMzYxLDkwMC43NiAxODg1LjE5OCw4OTkuODY1QzE4ODUuNjg3LDg5OS4wMTEgMTg4NS45MzEsODk4LjE5NyAxODg1LjkzMSw4OTcuNDI0QzE4ODUuOTMxLDg5Ny4yNjEgMTg4NS44NDksODk3LjE4IDE4ODUuNjg3LDg5Ny4xOEwxODg1LjkzMSw4OTYuNjkxTDE4ODUuOTMxLDg5NS45NTlDMTg4NS42MDUsODk1LjMwOCAxODg1LjM2MSw4OTQuOTgyIDE4ODUuMTk4LDg5NC45ODJMMTg4NS40NDIsODk0LjQ5NEwxODg1LjQ0Miw4OTMuNzYyQzE4ODUuNDQyLDg5My41OTkgMTg4NS4zNjEsODkzLjUxOCAxODg1LjE5OCw4OTMuNTE4QzE4ODUuNjg3LDg5Mi40NiAxODg1LjkzMSw4OTEuNzI3IDE4ODUuOTMxLDg5MS4zMkwxODg1LjkzMSw4OTEuMDc2QzE4ODUuNjA1LDg5MC40MjUgMTg4NS4zNjEsODkwLjEgMTg4NS4xOTgsODkwLjFDMTg4NS41MjQsODg5LjU3MSAxODg1LjY4Nyw4ODkuMDgyIDE4ODUuNjg3LDg4OC42MzVMMTg4NS42ODcsODg3LjY1OEMxODg1LjY4Nyw4ODcuMDg5IDE4ODUuNjA1LDg4Ni4zNTYgMTg4NS40NDIsODg1LjQ2MUMxODg1LjYwNSw4ODUuMjE3IDE4ODUuNjg3LDg4NC43MjggMTg4NS42ODcsODgzLjk5NkwxODg1LjQ0Miw4ODMuOTk2TDE4ODUuNjg3LDg4My41MDhMMTg4NS42ODcsODgzLjI2NEMxODg1LjY4Nyw4ODIuMTI0IDE4ODUuNTI0LDg4MS41NTUgMTg4NS4xOTgsODgxLjU1NUMxODg1LjUyNCw4ODAuNzQxIDE4ODUuNzY4LDg4MC4zMzQgMTg4NS45MzEsODgwLjMzNEwxODg1LjY4Nyw4NzkuODQ2TDE4ODUuNjg3LDg3OC4xMzdDMTg4NS42ODcsODc3Ljk3NCAxODg1LjUyNCw4NzcuMzIzIDE4ODUuMTk4LDg3Ni4xODRDMTg4NS4zMiw4NzUuMjA3IDE4ODUuNTY1LDg3NC43MTkgMTg4NS45MzEsODc0LjcxOUMxODg1LjYwNSw4NzMuOTA1IDE4ODUuMzYxLDg3My40OTggMTg4NS4xOTgsODczLjQ5OEMxODg1LjUyNCw4NzIuNjQ0IDE4ODUuNjg3LDg3MS45OTIgMTg4NS42ODcsODcxLjU0NUMxODg1LjUyNCw4NzEuMDU3IDE4ODUuMzYxLDg3MC44MTIgMTg4NS4xOTgsODcwLjgxMkMxODg1LjUyNCw4NzAuMjg0IDE4ODUuNjg3LDg2OS44NzcgMTg4NS42ODcsODY5LjU5MkwxODg1LjQ0Miw4NjguNjE1TDE4ODUuNjg3LDg2OC4xMjdMMTg4NS4xOTgsODY2LjkwNkMxODg1LjMyLDg2Ni4yNTUgMTg4NS40ODMsODY1LjkzIDE4ODUuNjg3LDg2NS45M0wxODg1LjQ0Miw4NjQuOTUzTDE4ODUuNjg3LDg2Mi41MTJDMTg4NS41MjQsODYyLjAyMyAxODg1LjM2MSw4NjEuNzc5IDE4ODUuMTk4LDg2MS43NzlMMTg4NS40NDIsODU4Ljg1TDE4ODUuNDQyLDg1NS42NzZDMTg4NS40NDIsODU1LjEwNiAxODg1LjUyNCw4NTQuMzc0IDE4ODUuNjg3LDg1My40NzhDMTg4NS41NjUsODUyLjgyNyAxODg1LjQwMiw4NTIuNTAyIDE4ODUuMTk4LDg1Mi41MDJMMTg4NS42ODcsODUxLjUyNUMxODg1LjM2MSw4NTAuOTk2IDE4ODUuMTk4LDg1MC41MDggMTg4NS4xOTgsODUwLjA2MUwxODg1LjE5OCw4NDkuODE2TDE4ODUuNjg3LDg0OC4xMDdMMTg4NS4xOTgsODQ3LjEzMUMxODg1LjQ0Miw4NDcuMTMxIDE4ODUuOTMxLDg0Ni4zOTggMTg4Ni42NjMsODQ0LjkzNEwxODg3LjE1MSw4NDQuOTM0TDE4ODguMzcyLDg0NS4xNzhDMTg4OS4wMjMsODQ1LjA1NiAxODg5LjM0OSw4NDQuODkzIDE4ODkuMzQ5LDg0NC42ODlaTTE5MTkuNjIyLDg1MC4zMDVDMTkxOS41NDEsODUwLjc5MyAxOTE4Ljg5LDg1MS4wMzcgMTkxNy42NjksODUxLjAzN0wxOTE2LjkzNyw4NTEuMDM3QzE5MTYuOTM3LDg1MS4yODEgMTkxNi43NzQsODUxLjYwNyAxOTE2LjQ0OCw4NTIuMDE0QzE5MTYuNDg5LDg1My4xNTMgMTkxNi42NTIsODUzLjcyMyAxOTE2LjkzNyw4NTMuNzIzQzE5MTYuNjExLDg1NC4yMTEgMTkxNi40NDgsODU0Ljc4MSAxOTE2LjQ0OCw4NTUuNDMyQzE5MTYuNDg5LDg1Ni43MzQgMTkxNi42NTIsODU3LjM4NSAxOTE2LjkzNyw4NTcuMzg1TDE5MTYuNjkyLDg1Ny44NzNMMTkxNi42OTIsODU4LjYwNUMxOTE2LjY5Miw4NTguNzY4IDE5MTYuNzc0LDg1OC44NSAxOTE2LjkzNyw4NTguODVMMTkxNi40NDgsODYwLjU1OUMxOTE2LjkzNyw4NjEuMzcyIDE5MTcuMTgxLDg2Mi4xODYgMTkxNy4xODEsODYzTDE5MTcuMTgxLDg2My43MzJMMTkxOC42NDYsODYzLjczMkMxOTE4LjgwOCw4NjMuNzMyIDE5MTguODksODYzLjY1MSAxOTE4Ljg5LDg2My40ODhDMTkxOS40MTksODYzLjgxNCAxOTE5LjkwNyw4NjMuOTc3IDE5MjAuMzU1LDg2My45NzdMMTkyMC41OTksODYzLjk3N0MxOTIwLjkyNCw4NjMuOTc3IDE5MjEuMDg3LDg2My44MTQgMTkyMS4wODcsODYzLjQ4OEMxOTIyLjU5Miw4NjMuODE0IDE5MjUuMTE1LDg2NC4wNTggMTkyOC42NTUsODY0LjIyMUwxOTI5LjYzMiw4NjMuNzMyTDE5MzEuMzQxLDg2My45NzdDMTkzMi44MDYsODYzLjg1NCAxOTMzLjUzOCw4NjMuNjkyIDE5MzMuNTM4LDg2My40ODhMMTkzNC43NTksODY0LjIyMUMxOTM1LjE2Niw4NjQuMjIxIDE5MzUuODk4LDg2NC4wNTggMTkzNi45NTYsODYzLjczMkMxOTM2Ljk5Nyw4NjQuMDU4IDE5MzcuMTYsODY0LjIyMSAxOTM3LjQ0NCw4NjQuMjIxQzE5MzkuNjQyLDg2My44OTUgMTk0MS4wMjUsODYzLjczMiAxOTQxLjU5NSw4NjMuNzMyQzE5NDIuMjA1LDg2NC4wNTggMTk0Mi44NTYsODY0LjIyMSAxOTQzLjU0OCw4NjQuMjIxTDE5NDQuMjgsODY0LjIyMUMxOTQ0LjkzMSw4NjMuMjQ0IDE5NDUuOTA4LDg2Mi43NTYgMTk0Ny4yMSw4NjIuNzU2QzE5NDcuMjEsODYyLjEwNSAxOTQ3Ljk0Miw4NjEuMjkxIDE5NDkuNDA3LDg2MC4zMTRMMTk0OS40MDcsODU4LjYwNUMxOTQ5LjQwNyw4NTguNDQzIDE5NDkuMzI2LDg1OC4zNjEgMTk0OS4xNjMsODU4LjM2MUwxOTQ5LjQwNyw4NTcuODczQzE5NDkuNDA3LDg1NC40NTUgMTk0OC41MTIsODUyLjc0NiAxOTQ2LjcyMiw4NTIuNzQ2QzE5NDYuNzIyLDg1Mi4zOCAxOTQ1LjgyNyw4NTEuNjQ3IDE5NDQuMDM2LDg1MC41NDlMMTk0My41NDgsODUwLjU0OUMxOTQzLjIyMiw4NTAuNTg5IDE5NDMuMDYsODUwLjc1MiAxOTQzLjA2LDg1MS4wMzdDMTk0Mi41MzEsODUwLjcxMiAxOTQyLjA0Miw4NTAuNTQ5IDE5NDEuNTk1LDg1MC41NDlMMTkzOS44ODYsODUxLjAzN0wxOTM4LjkwOSw4NTEuMDM3QzE5MzYuNTQ5LDg1MC43MTIgMTkzNS4yNDcsODUwLjU0OSAxOTM1LjAwMyw4NTAuNTQ5QzE5MzQuNjc3LDg1MC41NDkgMTkzNC41MTUsODUwLjYzIDE5MzQuNTE1LDg1MC43OTNMMTkzMy4yOTQsODUwLjU0OUwxOTMxLjM0MSw4NTAuNTQ5QzE5MzAuOTc1LDg1MC41NDkgMTkzMC42NDksODUwLjYzIDE5MzAuMzY0LDg1MC43OTNDMTkzMC4wNzksODUwLjYzIDE5MjkuNzU0LDg1MC41NDkgMTkyOS4zODgsODUwLjU0OUwxOTI3LjkyMyw4NTAuNzkzQzE5MjcuMDI4LDg1MC42MyAxOTI2LjM3Nyw4NTAuNTQ5IDE5MjUuOTcsODUwLjU0OUwxOTIzLjc3Myw4NTAuNzkzQzE5MjEuNjk3LDg1MC40NjcgMTkyMC4zMTQsODUwLjMwNSAxOTE5LjYyMiw4NTAuMzA1Wk0xOTAyLjUzMiw4NTEuMDM3QzE5MDEuNjM3LDg1MC44NzQgMTkwMC45ODYsODUwLjc5MyAxOTAwLjU3OSw4NTAuNzkzQzE4OTcuMTYxLDg1MS45MzIgMTg5NS40NTIsODUyLjc0NiAxODk1LjQ1Miw4NTMuMjM0QzE4OTUuNDUyLDg1My42MDEgMTg5NS4wNDUsODU0LjMzMyAxODk0LjIzMSw4NTUuNDMyTDE4OTQuMjMxLDg1NS45MkMxODk0LjIzMSw4NTYuMjg2IDE4OTQuMzEzLDg1Ni42MTIgMTg5NC40NzYsODU2Ljg5NkwxODkzLjc0Myw4NjAuMzE0TDE4OTQuNDc2LDg2MS4yOTFMMTg5NC40NzYsODYyLjI2OEMxODk0LjE1LDg2My40MDcgMTg5My45ODcsODY0LjA1OCAxODkzLjk4Nyw4NjQuMjIxQzE4OTMuOTg3LDg2NC41ODcgMTg5NC4wNjksODY0LjkxMiAxODk0LjIzMSw4NjUuMTk3TDE4OTMuOTg3LDg2Ni42NjJMMTg5My45ODcsODY3LjE1TDE4OTQuNDc2LDg2Ny44ODNMMTg5NC40NzYsODcwLjMyNEwxODkzLjk4Nyw4NzIuMDMzTDE4OTQuMjMxLDg3My4yNTRMMTg5My45ODcsODc0LjQ3NUMxODkzLjk4Nyw4NzQuNTU2IDE4OTQuMDY5LDg3NS42MTQgMTg5NC4yMzEsODc3LjY0OEMxODk0LjIzMSw4NzcuODkzIDE4OTQuMTUsODc4Ljg2OSAxODkzLjk4Nyw4ODAuNTc4TDE4OTQuMjMxLDg4MS4wNjZDMTg5NC4wNjksODgxLjM1MSAxODkzLjk4Nyw4ODEuNjc3IDE4OTMuOTg3LDg4Mi4wNDNMMTg5My45ODcsODgyLjc3NUMxODk0LjMxMyw4ODMuOTE1IDE4OTQuNDc2LDg4NC41NjYgMTg5NC40NzYsODg0LjcyOEMxODk0LjQ3Niw4ODUuMjU3IDE4OTQuMjMxLDg4NS44MjcgMTg5My43NDMsODg2LjQzN0wxODkzLjc0Myw4ODYuOTI2QzE4OTQuMDY5LDg4OC41MTMgMTg5NC4yMzEsODg5LjQwOCAxODk0LjIzMSw4ODkuNjExTDE4OTMuNzQzLDg5MC4zNDRMMTg5My43NDMsODkxLjA3NkMxODkzLjc0Myw4OTEuNDQyIDE4OTMuODI1LDg5MS43NjggMTg5My45ODcsODkyLjA1M0MxODkzLjgyNSw4OTIuMzM4IDE4OTMuNzQzLDg5Mi42NjMgMTg5My43NDMsODkzLjAyOUMxODk0LjIzMSw4OTYuMDgxIDE4OTQuNDc2LDg5OC4xMTYgMTg5NC40NzYsODk5LjEzM0MxODkzLjk4Nyw4OTkuOTA2IDE4OTMuNzQzLDkwMC45NjQgMTg5My43NDMsOTAyLjMwN0MxODk0LjA2OSw5MDIuMzQ3IDE4OTQuMjMxLDkwMi41MSAxODk0LjIzMSw5MDIuNzk1TDE4OTQuMjMxLDkwMy4wMzlMMTg5My43NDMsOTAzLjc3MUMxODkzLjc0Myw5MDQuMyAxODkzLjk4Nyw5MDQuODcgMTg5NC40NzYsOTA1LjQ4TDE4OTQuNDc2LDkwNS45NjlDMTg5NC4xNSw5MDcuMTA4IDE4OTMuOTg3LDkwNy43NTkgMTg5My45ODcsOTA3LjkyMkwxODkzLjk4Nyw5MDguODk4QzE4OTMuOTg3LDkwOS4zNDYgMTg5NC4xNSw5MDkuODM0IDE4OTQuNDc2LDkxMC4zNjNDMTg5NC40NzYsOTEwLjc3IDE4OTQuMzk0LDkxMS40MjEgMTg5NC4yMzEsOTEyLjMxNkMxODk0LjM5NCw5MTQuNTU0IDE4OTQuNDc2LDkxNS45MzggMTg5NC40NzYsOTE2LjQ2N0MxODk0LjMxMyw5MTguNzQ1IDE4OTQuMjMxLDkyMC4yMSAxODk0LjIzMSw5MjAuODYxQzE4OTYuMzA3LDkyNC4yNzkgMTkwMC41MzgsOTI1Ljk4OCAxOTA2LjkyNyw5MjUuOTg4QzE5MDcuMDA4LDkyNS45ODggMTkwNy4zMzQsOTI1LjkwNyAxOTA3LjkwMyw5MjUuNzQ0QzE5MDguNTU0LDkyNS45MDcgMTkwOS4yMDUsOTI1Ljk4OCAxOTA5Ljg1Niw5MjUuOTg4QzE5MTAuMTgyLDkyNS40NTkgMTkxMC4zNDUsOTI1LjA1MiAxOTEwLjM0NSw5MjQuNzY4TDE5MTAuMTAxLDkyMy4wNTlMMTkxMC4zNDUsOTIxLjM1QzE5MTAuMTgyLDkxOS44MDMgMTkxMC4xMDEsOTE4LjI1NyAxOTEwLjEwMSw5MTYuNzExTDE5MTAuMTAxLDkxNi40NjdDMTkxMC4xMDEsOTE2LjMwNCAxOTEwLjAxOSw5MTYuMjIzIDE5MDkuODU2LDkxNi4yMjNDMTkxMC4xODIsOTE1LjY5NCAxOTEwLjM0NSw5MTUuMjg3IDE5MTAuMzQ1LDkxNS4wMDJDMTkxMC4wMTksOTE0LjQ3MyAxOTA5Ljg1Niw5MTMuOTg1IDE5MDkuODU2LDkxMy41MzdMMTkwOS44NTYsOTEzLjI5M0MxOTA5Ljg1Niw5MTIuNjAxIDE5MDkuOTM4LDkxMS43MDYgMTkxMC4xMDEsOTEwLjYwN0wxOTA5Ljg1Niw5MTAuMTE5TDE5MTAuMTAxLDkwOS42MzFDMTkwOS45MzgsOTA3LjkyMiAxOTA5Ljg1Niw5MDYuNTM4IDE5MDkuODU2LDkwNS40OEwxOTEwLjEwMSw5MDMuNzcxQzE5MDkuOTM4LDkwMy40NDYgMTkwOS44NTYsOTAzLjIwMiAxOTA5Ljg1Niw5MDMuMDM5TDE5MTAuMTAxLDkwMS44MThMMTkwOS44NTYsOTAwLjg0MkMxOTA5Ljg1Niw5MDAuNTU3IDE5MTAuMDE5LDg5OS45MDYgMTkxMC4zNDUsODk4Ljg4OUMxOTEwLjAxOSw4OTguMjc4IDE5MDkuODU2LDg5Ny41NDYgMTkwOS44NTYsODk2LjY5MUMxOTEwLjE4Miw4OTUuNjMzIDE5MTAuMzQ1LDg5NC45MDEgMTkxMC4zNDUsODk0LjQ5NEwxOTEwLjM0NSw4OTQuMjVDMTkxMC4zNDUsODkzLjQzNiAxOTEwLjE4Miw4OTMuMDI5IDE5MDkuODU2LDg5My4wMjlDMTkxMC4xODIsODkyLjUgMTkxMC4zNDUsODkyLjAxMiAxOTEwLjM0NSw4OTEuNTY0TDE5MTAuMzQ1LDg5MC41ODhDMTkxMC4zNDUsODkwLjAxOCAxOTEwLjI2Myw4ODkuMjg2IDE5MTAuMTAxLDg4OC4zOTFDMTkxMC4yNjMsODg4LjE0NiAxOTEwLjM0NSw4ODcuNjU4IDE5MTAuMzQ1LDg4Ni45MjZMMTkxMC4xMDEsODg2LjkyNkwxOTEwLjM0NSw4ODYuNDM3TDE5MTAuMzQ1LDg4Ni4xOTNDMTkxMC4zNDUsODg1LjA1NCAxOTEwLjE4Miw4ODQuNDg0IDE5MDkuODU2LDg4NC40ODRDMTkxMC4xODIsODgzLjY3MSAxOTEwLjQyNiw4ODMuMjY0IDE5MTAuNTg5LDg4My4yNjRMMTkwOS44NTYsODc5LjYwMkMxOTEwLjAxOSw4NzguMjE4IDE5MTAuMTAxLDg3Ny4xNiAxOTEwLjEwMSw4NzYuNDI4TDE5MDkuODU2LDg3Ni40MjhDMTkxMC4xODIsODc1LjU3MyAxOTEwLjM0NSw4NzQuOTIyIDE5MTAuMzQ1LDg3NC40NzVDMTkxMC4xODIsODczLjk4NiAxOTEwLjAxOSw4NzMuNzQyIDE5MDkuODU2LDg3My43NDJMMTkxMC4zNDUsODcyLjc2NkMxOTEwLjIyMyw4NzAuOTc1IDE5MTAuMDYsODcwLjA4IDE5MDkuODU2LDg3MC4wOEwxOTEwLjM0NSw4NjYuNDE4TDE5MDkuODU2LDg2NS4xOTdDMTkxMC4wMTksODYzLjQwNyAxOTEwLjEwMSw4NjEuODYxIDE5MTAuMTAxLDg2MC41NTlMMTkxMC4xMDEsODU4LjYwNUMxOTEwLjEwMSw4NTguMDM2IDE5MTAuMTgyLDg1Ny4zMDMgMTkxMC4zNDUsODU2LjQwOEMxOTEwLjIyMyw4NTUuNzU3IDE5MTAuMDYsODU1LjQzMiAxOTA5Ljg1Niw4NTUuNDMyTDE5MTAuMzQ1LDg1NC40NTVDMTkxMC4wMTksODUzLjkyNiAxOTA5Ljg1Niw4NTMuNDM4IDE5MDkuODU2LDg1Mi45OUwxOTEwLjEwMSw4NTEuMjgxQzE5MDkuODE2LDg1MS4xMTggMTkwOC42NzYsODUwLjg3NCAxOTA2LjY4Myw4NTAuNTQ5TDE5MDIuNTMyLDg1MS4wMzdaTTE5MTcuMTgxLDg4MS4zMTFDMTkxNi42OTIsODgzLjUwOCAxOTE2LjQ0OCw4ODQuNjQ3IDE5MTYuNDQ4LDg4NC43MjhMMTkxNi42OTIsODg0LjcyOEwxOTE2LjQ0OCw4ODUuMjE3TDE5MTYuNDQ4LDg4NS43MDVDMTkxNi40ODksODg2LjY0MSAxOTE2LjczMyw4ODcuNTM2IDE5MTcuMTgxLDg4OC4zOTFDMTkxNi44NTUsODg5LjA0MiAxOTE2LjY5Miw4ODkuOTM3IDE5MTYuNjkyLDg5MS4wNzZMMTkxNi42OTIsODkzLjAyOUMxOTE2LjY5Miw4OTMuMTkyIDE5MTYuNzc0LDg5My4yNzMgMTkxNi45MzcsODkzLjI3M0wxOTE2LjY5Miw4OTMuNzYyTDE5MTYuNjkyLDg5NC43MzhMMTkxOC44OSw4OTQuNzM4QzE5MjAuMDI5LDg5NC40MTMgMTkyMC42OCw4OTQuMjUgMTkyMC44NDMsODk0LjI1TDE5MjMuNzczLDg5NC4yNUMxOTI0LjA5OCw4OTQuMjkxIDE5MjQuMjYxLDg5NC40NTMgMTkyNC4yNjEsODk0LjczOEMxOTI2LjE3Myw4OTQuNTc1IDE5MjcuNTU3LDg5NC40OTQgMTkyOC40MTEsODk0LjQ5NEwxOTI4LjY1NSw4OTQuNDk0QzE5MjkuNDY5LDg5NC40OTQgMTkzMC42OSw4OTQuNTc1IDE5MzIuMzE3LDg5NC43MzhMMTkzMi4zMTcsODk0LjQ5NEwxOTMyLjgwNiw4OTQuNzM4TDE5MzMuMjk0LDg5NC43MzhDMTkzNC4xMDgsODk0LjczOCAxOTM1LjMyOSw4OTQuODIgMTkzNi45NTYsODk0Ljk4MkMxOTM3LjI4Miw4OTQuMDg3IDE5MzguNjY1LDg5My41MTggMTk0MS4xMDYsODkzLjI3M0MxOTQxLjY3Niw4OTIuNjYzIDE5NDIuMzI3LDg5MS4wMzUgMTk0My4wNiw4ODguMzkxQzE5NDIuMzY4LDg4NC44MSAxOTQxLjA2Niw4ODMuMDIgMTkzOS4xNTMsODgzLjAyQzE5MzguNjY1LDg4Mi4zNjggMTkzNy44NTEsODgxLjc5OSAxOTM2LjcxMiw4ODEuMzExTDE5MzUuNDkxLDg4MS4zMTFDMTkzNS4zMjksODgxLjMxMSAxOTM1LjI0Nyw4ODEuMzkyIDE5MzUuMjQ3LDg4MS41NTVMMTkzNC43NTksODgxLjMxMUwxOTM0LjI3MSw4ODEuMzExQzE5MzMuMTcyLDg4MS40NzMgMTkzMi42MDIsODgxLjcxNyAxOTMyLjU2Miw4ODIuMDQzTDE5MjkuMTQ0LDg4MS4zMTFMMTkyNi43MDIsODgyLjA0M0MxOTI2LjE3Myw4ODEuNzE3IDE5MjUuNjg1LDg4MS41NTUgMTkyNS4yMzcsODgxLjU1NUMxOTI0LjA5OCw4ODEuNTU1IDE5MjMuNTI4LDg4MS43MTcgMTkyMy41MjgsODgyLjA0M0MxOTIyLjk5OSw4ODEuNzE3IDE5MjIuNTExLDg4MS41NTUgMTkyMi4wNjQsODgxLjU1NUwxOTIwLjg0Myw4ODEuNTU1QzE5MjAuNDc3LDg4MS41NTUgMTkyMC4xNTEsODgxLjYzNiAxOTE5Ljg2Niw4ODEuNzk5QzE5MTkuMzM3LDg4MS40NzMgMTkxOC44NDksODgxLjMxMSAxOTE4LjQwMSw4ODEuMzExTDE5MTcuMTgxLDg4MS4zMTFaTTE5MzAuMTIsOTEyLjgwNUMxOTI4LjMzLDkxMi40NzkgMTkyNi43ODQsOTEyLjMxNiAxOTI1LjQ4MSw5MTIuMzE2QzE5MjUuNDgxLDkxMi41NjEgMTkyNS4yMzcsOTEyLjgwNSAxOTI0Ljc0OSw5MTMuMDQ5QzE5MjQuMjIsOTEyLjcyMyAxOTIzLjgxMyw5MTIuNTYxIDE5MjMuNTI4LDkxMi41NjFMMTkyMS44MTksOTEyLjgwNUMxOTIxLjI5LDkxMi40NzkgMTkyMC44MDIsOTEyLjMxNiAxOTIwLjM1NSw5MTIuMzE2QzE5MTkuMzM3LDkxMi42NDIgMTkxOC42ODYsOTEyLjgwNSAxOTE4LjQwMSw5MTIuODA1TDE5MTYuOTM3LDkxMi44MDVDMTkxNi43NzQsOTEzLjA4OSAxOTE2LjY5Miw5MTMuNDE1IDE5MTYuNjkyLDkxMy43ODFMMTkxNi42OTIsOTE0LjI3NEMxOTE2LjY5Miw5MTQuNDM5IDE5MTYuNzc0LDkxNC41MjEgMTkxNi45MzcsOTE0LjUyMUwxOTE2LjY5Miw5MTUuMDE0QzE5MTYuNzc0LDkxNi44MjMgMTkxNi45MzcsOTE3LjcyOCAxOTE3LjE4MSw5MTcuNzI4TDE5MTYuOTM3LDkxOC4yMjJMMTkxNi45MzcsOTE5LjQ1NUMxOTE2LjkzNyw5MTkuNjE5IDE5MTcuMDE4LDkxOS43MDIgMTkxNy4xODEsOTE5LjcwMkMxOTE2Ljg1NSw5MjAuMjM2IDE5MTYuNjkyLDkyMC42NDcgMTkxNi42OTIsOTIwLjkzNUMxOTE3LjAxOCw5MjEuNDY5IDE5MTcuMTgxLDkyMS45NjMgMTkxNy4xODEsOTIyLjQxNUMxOTE2LjY5Miw5MjMuNjA3IDE5MTYuNDQ4LDkyNC4yNjUgMTkxNi40NDgsOTI0LjM4OEMxOTE2LjQ0OCw5MjUuMjUxIDE5MTcuNTA2LDkyNS42ODMgMTkxOS42MjIsOTI1LjY4M0MxOTE5LjYyMiw5MjUuODQ2IDE5MTkuNzA0LDkyNS45MjcgMTkxOS44NjYsOTI1LjkyN0MxOTIwLjAyOSw5MjUuOTI3IDE5MjAuNjgsOTI1Ljc4NSAxOTIxLjgxOSw5MjUuNUwxOTI0Ljk5Myw5MjUuNUMxOTI2LjE3Myw5MjUuODI1IDE5MjYuODI0LDkyNS45ODggMTkyNi45NDYsOTI1Ljk4OEMxOTI3LjM1Myw5MjUuOTg4IDE5MjguMDg2LDkyNS44MjUgMTkyOS4xNDQsOTI1LjVDMTkyOS42NzMsOTI1LjgyNSAxOTMwLjE2MSw5MjUuOTg4IDE5MzAuNjA4LDkyNS45ODhMMTkzMi41NjIsOTI1Ljk4OEMxOTMyLjg0Niw5MjUuOTg4IDE5MzMuNjYsOTI1LjY2MyAxOTM1LjAwMyw5MjUuMDEyQzE5MzYuMTgzLDkyNS4zMzcgMTkzNy44MTEsOTI1LjU4MSAxOTM5Ljg4Niw5MjUuNzQ0QzE5NDUuNTgyLDkyNC44MDggMTk0OC40MzEsOTIzLjUwNiAxOTQ4LjQzMSw5MjEuODM4QzE5NDguNjc1LDkyMS44MzggMTk0OS4wODIsOTIxLjM1IDE5NDkuNjUxLDkyMC4zNzNMMTk0OS42NTEsOTE5LjE1MkMxOTQ5LjY1MSw5MTguOTkgMTk0OS41Nyw5MTguOTA4IDE5NDkuNDA3LDkxOC45MDhMMTk0OS42NTEsOTE4LjQyTDE5NDkuNjUxLDkxNy40NDNDMTk0OC45Niw5MTYuODc0IDE5NDguMTQ2LDkxNS43MzQgMTk0Ny4yMSw5MTQuMDI1QzE5NDYuMDMsOTEzLjM3NCAxOTQ0LjQ4NCw5MTIuODg2IDE5NDIuNTcxLDkxMi41NjFDMTk0Mi40MDksOTEyLjU2MSAxOTQyLjE2NCw5MTIuNjQyIDE5NDEuODM5LDkxMi44MDVDMTk0MS41NTQsOTEyLjY0MiAxOTQxLjIyOSw5MTIuNTYxIDE5NDAuODYyLDkxMi41NjFMMTkzOS4xNTMsOTEyLjgwNUMxOTM4LjU0Myw5MTIuNDc5IDE5MzcuODkyLDkxMi4zMTYgMTkzNy4yLDkxMi4zMTZMMTkzNi45NTYsOTEyLjMxNkMxOTM2LjYzMSw5MTIuMzY3IDE5MzYuNDY4LDkxMi41NSAxOTM2LjQ2OCw5MTIuODY2TDE5MzUuMjQ3LDkxMi42MjJDMTkzNC40MzMsOTEyLjYyMiAxOTM0LjAyNiw5MTIuNzY0IDE5MzQuMDI2LDkxMy4wNDlDMTkzMi43MjQsOTEyLjM5OCAxOTMxLjgyOSw5MTIuMDcyIDE5MzEuMzQxLDkxMi4wNzJMMTkzMC44NTMsOTEyLjA3MkMxOTMwLjYwOCw5MTIuMDcyIDE5MzAuMzY0LDkxMi4zMTYgMTkzMC4xMiw5MTIuODA1WiIgc3R5bGU9ImZpbGw6cmdiKDEyOCwxMjgsMTI4KTtmaWxsLXJ1bGU6bm9uemVybzsiLz4KICAgICAgICAgICAgPHBhdGggZD0iTTE5NjEuMzcsODQ0LjY4OUMxOTYyLjE0Myw4NDUuMDE1IDE5NjMuMTIsODQ1LjE3OCAxOTY0LjMsODQ1LjE3OEMxOTY0LjUwMyw4NDUuMTc4IDE5NjUuMzE3LDg0NS4wOTYgMTk2Ni43NDEsODQ0LjkzNEMxOTY3LjM5Miw4NDUuMDU2IDE5NjcuNzE4LDg0NS4yMTggMTk2Ny43MTgsODQ1LjQyMkMxOTY4Ljg1Nyw4NDUuMjU5IDE5NjkuNTksODQ1LjA5NiAxOTY5LjkxNSw4NDQuOTM0TDE5NzEuNjI0LDg0NS4xNzhDMTk3Mi4wMzEsODQ1LjE3OCAxOTcyLjY4Miw4NDUuMDk2IDE5NzMuNTc3LDg0NC45MzRDMTk3NC40MzIsODQ1LjA5NiAxOTc1LjI0NSw4NDUuMTc4IDE5NzYuMDE5LDg0NS4xNzhDMTk3Ny4zMjEsODQ1LjE3OCAxOTc3Ljk3Miw4NDUuMDE1IDE5NzcuOTcyLDg0NC42ODlDMTk3OC41ODIsODQ1LjAxNSAxOTc5LjMxNSw4NDUuMTc4IDE5ODAuMTY5LDg0NS4xNzhMMTk4MC42NTcsODQ0LjkzNEwxOTgxLjE0Niw4NDUuMTc4QzE5ODEuNzk3LDg0NS4wNTYgMTk4Mi4xMjIsODQ0Ljg5MyAxOTgyLjEyMiw4NDQuNjg5TDE5ODMuMzQzLDg0NC45MzRMMTk4NC4zMTksODQ0LjkzNEMxOTg1LjEzMyw4NDQuOTM0IDE5ODYuMzU0LDg0NS4wMTUgMTk4Ny45ODEsODQ1LjE3OEwxOTg3Ljk4MSw4NDQuOTM0TDE5ODguNDcsODQ1LjE3OEMxOTg5LjI4NCw4NDUuMTc4IDE5ODkuNjksODQ1LjAxNSAxOTg5LjY5LDg0NC42ODlDMTk5MC42NjcsODQ1LjAxNSAxOTkxLjg4OCw4NDUuMTc4IDE5OTMuMzUzLDg0NS4xNzhDMTk5My44NDEsODQ1LjAxNSAxOTk0LjA4NSw4NDQuODUyIDE5OTQuMDg1LDg0NC42ODlDMTk5NC42MTQsODQ1LjAxNSAxOTk1LjEwMiw4NDUuMTc4IDE5OTUuNTUsODQ1LjE3OEwxOTk1Ljc5NCw4NDUuMTc4TDE5OTcuMjU5LDg0NC45MzRDMTk5Ny41NDQsODQ1LjA5NiAxOTk3Ljk1MSw4NDUuMTc4IDE5OTguNDgsODQ1LjE3OEwxOTk5LjQ1Niw4NDQuNjg5QzIwMDAuODQsODQ0Ljg1MiAyMDAxLjk3OSw4NDQuOTM0IDIwMDIuODc0LDg0NC45MzRDMjAwMy4wMzcsODQ0LjkzNCAyMDAzLjExOCw4NDQuODUyIDIwMDMuMTE4LDg0NC42ODlDMjAwMy43NjksODQ1LjAxNSAyMDA0LjY2NCw4NDUuMTc4IDIwMDUuODA0LDg0NS4xNzhMMjAwNi43OCw4NDUuMTc4QzIwMDYuOTQzLDg0NS4xNzggMjAwNy4wMjQsODQ1LjA5NiAyMDA3LjAyNCw4NDQuOTM0TDIwMDcuNTEzLDg0NS4xNzhMMjAwOS43MSw4NDUuMTc4QzIwMTAuNTI0LDg0NS4xNzggMjAxMC45MzEsODQ1LjAxNSAyMDEwLjkzMSw4NDQuNjg5TDIwMTEuOTA3LDg0NS4xNzhDMjAxMy4yMDksODQ1LjA1NiAyMDEzLjg2LDg0NC44OTMgMjAxMy44Niw4NDQuNjg5QzIwMTQuNTkzLDg0NS4wMTUgMjAxNS40MDcsODQ1LjE3OCAyMDE2LjMwMiw4NDUuMTc4TDIwMTYuMzAyLDg0NC45MzRMMjAxNi43OSw4NDUuMTc4TDIwMTcuNTIzLDg0NS4xNzhDMjAxNy42ODUsODQ1LjE3OCAyMDE3Ljc2Nyw4NDUuMDk2IDIwMTcuNzY3LDg0NC45MzRMMjAxOC4yNTUsODQ1LjE3OEwyMDE5LjQ3Niw4NDUuMTc4QzIwMjAuMjg5LDg0NS4xNzggMjAyMC42OTYsODQ1LjAxNSAyMDIwLjY5Niw4NDQuNjg5QzIwMjEuMjI1LDg0NS4wMTUgMjAyMS43MTQsODQ1LjE3OCAyMDIyLjE2MSw4NDUuMTc4TDIwMjIuODk0LDg0NS4xNzhDMjAyMy43MDcsODQ1LjE3OCAyMDI0LjExNCw4NDUuMDE1IDIwMjQuMTE0LDg0NC42ODlDMjAyNi4yMyw4NDUuMDU2IDIwMjcuMjg4LDg0NS4zIDIwMjcuMjg4LDg0NS40MjJDMjAyOC4xMDIsODQ1LjA5NiAyMDI4LjUwOSw4NDQuODUyIDIwMjguNTA5LDg0NC42ODlMMjAyOC45OTcsODQ0LjkzNEwyMDI5LjczLDg0NC45MzRDMjAyOS44OTIsODQ0LjkzNCAyMDI5Ljk3NCw4NDQuODUyIDIwMjkuOTc0LDg0NC42ODlDMjAzMC4zODEsODQ0LjY4OSAyMDMxLjAzMiw4NDUuMzQgMjAzMS45MjcsODQ2LjY0M0MyMDMxLjYwMSw4NDcuMTcyIDIwMzEuNDM5LDg0Ny41NzggMjAzMS40MzksODQ3Ljg2M0MyMDMxLjYwMSw4NDguMzUyIDIwMzEuNzY0LDg0OC41OTYgMjAzMS45MjcsODQ4LjU5NkMyMDMxLjQzOSw4NDkuNDA5IDIwMzEuMTk0LDg1MC4wNjEgMjAzMS4xOTQsODUwLjU0OUMyMDMxLjIzNSw4NTEuMiAyMDMxLjM5OCw4NTEuNTI1IDIwMzEuNjgzLDg1MS41MjVDMjAzMS4zNTcsODUyLjA1NCAyMDMxLjE5NCw4NTIuNTQzIDIwMzEuMTk0LDg1Mi45OUMyMDMxLjE5NCw4NTMuODA0IDIwMzEuMzU3LDg1NC4yMTEgMjAzMS42ODMsODU0LjIxMUMyMDMxLjM1Nyw4NTQuNjk5IDIwMzEuMTk0LDg1NS4yNjkgMjAzMS4xOTQsODU1LjkyQzIwMzEuMjM1LDg1Ny4yMjIgMjAzMS4zOTgsODU3Ljg3MyAyMDMxLjY4Myw4NTcuODczTDIwMzEuNDM5LDg1OC4zNjFMMjAzMS40MzksODU5LjA5NEMyMDMxLjQzOSw4NTkuMjU2IDIwMzEuNTIsODU5LjMzOCAyMDMxLjY4Myw4NTkuMzM4TDIwMzEuMTk0LDg2MS4wNDdDMjAzMS42ODMsODYxLjg2MSAyMDMxLjkyNyw4NjIuNjc0IDIwMzEuOTI3LDg2My40ODhDMjAzMS45MjcsODYzLjk3NyAyMDMxLjY4Myw4NjUuMTE2IDIwMzEuMTk0LDg2Ni45MDZMMjAzMS4xOTQsODY3LjE1QzIwMzEuMTk0LDg2Ny4zMTMgMjAzMS4yNzYsODY3LjM5NSAyMDMxLjQzOSw4NjcuMzk1QzIwMzEuMjc2LDg2Ny43MiAyMDMxLjE5NCw4NjcuOTY0IDIwMzEuMTk0LDg2OC4xMjdDMjAzMS41NjEsODY5LjkxNyAyMDMxLjgwNSw4NzAuODEyIDIwMzEuOTI3LDg3MC44MTJMMjAzMS4xOTQsODcyLjAzM0MyMDMxLjQzOSw4NzMuOTg2IDIwMzEuNjgzLDg3NC45NjMgMjAzMS45MjcsODc0Ljk2M0MyMDMxLjYwMSw4NzUuNzc3IDIwMzEuNDM5LDg3Ni40MjggMjAzMS40MzksODc2LjkxNkMyMDMxLjQzOSw4NzYuOTk3IDIwMzEuNjAxLDg3Ny44OTMgMjAzMS45MjcsODc5LjYwMkMyMDMxLjYwMSw4ODAuMTMxIDIwMzEuNDM5LDg4MC41MzcgMjAzMS40MzksODgwLjgyMkMyMDMxLjc2NCw4ODEuMzUxIDIwMzEuOTI3LDg4MS44MzkgMjAzMS45MjcsODgyLjI4N0MyMDMxLjQzOSw4ODMuODMzIDIwMzEuMTk0LDg4NC44MSAyMDMxLjE5NCw4ODUuMjE3TDIwMzEuNDM5LDg4NS4yMTdMMjAzMS4xOTQsODg1LjcwNUwyMDMxLjE5NCw4ODYuMTkzQzIwMzEuMjM1LDg4Ny4xMjkgMjAzMS40NzksODg4LjAyNCAyMDMxLjkyNyw4ODguODc5QzIwMzEuNjAxLDg4OS41MyAyMDMxLjQzOSw4OTAuNDI1IDIwMzEuNDM5LDg5MS41NjRMMjAzMS40MzksODkzLjUxOEMyMDMxLjQzOSw4OTMuNjggMjAzMS41Miw4OTMuNzYyIDIwMzEuNjgzLDg5My43NjJMMjAzMS40MzksODk0LjI1TDIwMzEuNDM5LDg5NC40OTRDMjAzMS40NzksODk1LjMwOCAyMDMxLjY0Miw4OTUuNzE1IDIwMzEuOTI3LDg5NS43MTVMMjAzMS42ODMsODk2LjIwM0wyMDMxLjY4Myw4OTcuOTEyQzIwMzEuNjgzLDg5OC4wNzUgMjAzMS43NjQsODk4LjE1NiAyMDMxLjkyNyw4OTguMTU2TDIwMzEuNDM5LDg5OS4xMzNMMjAzMS42ODMsOTAwLjM1M0MyMDMxLjM1Nyw5MDIuNzk1IDIwMzEuMTk0LDkwNC41ODUgMjAzMS4xOTQsOTA1LjcyNUwyMDMxLjQzOSw5MDUuNzI1TDIwMzEuMTk0LDkwNi4yMTNDMjAzMS4zMTYsOTA2Ljg2NCAyMDMxLjQ3OSw5MDcuMTg5IDIwMzEuNjgzLDkwNy4xODlDMjAzMS4zNTcsOTA3LjcxOCAyMDMxLjE5NCw5MDguMjA3IDIwMzEuMTk0LDkwOC42NTRDMjAzMS41Miw5MDkuNDY4IDIwMzEuNzY0LDkwOS44NzUgMjAzMS45MjcsOTA5Ljg3NUMyMDMxLjYwMSw5MTAuNDA0IDIwMzEuNDM5LDkxMC44OTIgMjAzMS40MzksOTExLjM0TDIwMzEuNDM5LDkxMi44MDVDMjAzMS40MzksOTEyLjk2NyAyMDMxLjUyLDkxMy4wNDkgMjAzMS42ODMsOTEzLjA0OUwyMDMxLjQzOSw5MTMuNTM3TDIwMzEuNDM5LDkxNC43NThDMjAzMS40MzksOTE0LjkyMSAyMDMxLjUyLDkxNS4wMDIgMjAzMS42ODMsOTE1LjAwMkwyMDMxLjQzOSw5MTUuNDlDMjAzMS41Miw5MTcuMjgxIDIwMzEuNjgzLDkxOC4xNzYgMjAzMS45MjcsOTE4LjE3NkwyMDMxLjY4Myw5MTguNjY0TDIwMzEuNjgzLDkxOS44ODVDMjAzMS42ODMsOTIwLjA0OCAyMDMxLjc2NCw5MjAuMTI5IDIwMzEuOTI3LDkyMC4xMjlDMjAzMS42MDEsOTIwLjY1OCAyMDMxLjQzOSw5MjEuMDY1IDIwMzEuNDM5LDkyMS4zNUMyMDMxLjc2NCw5MjEuODc5IDIwMzEuOTI3LDkyMi4zNjcgMjAzMS45MjcsOTIyLjgxNEMyMDMxLjkyNyw5MjMuMTQgMjAzMS42ODMsOTIzLjcxIDIwMzEuMTk0LDkyNC41MjNDMjAzMS4zOTgsOTI1LjY2MyAyMDMxLjY0Miw5MjYuMjMyIDIwMzEuOTI3LDkyNi4yMzJMMjAzMS4xOTQsOTI4LjQzQzIwMzEuMzE2LDkyOS4wODEgMjAzMS40NzksOTI5LjQwNiAyMDMxLjY4Myw5MjkuNDA2QzIwMzEuNjgzLDkzMC4xNzkgMjAzMC43MDYsOTMwLjgzIDIwMjguNzUzLDkzMS4zNTlMMjAyNS4zMzUsOTMwLjYyN0MyMDI0LjAzMyw5MzAuNzkgMjAyMy4zODIsOTMxLjAzNCAyMDIzLjM4Miw5MzEuMzU5QzIwMjIuODUzLDkzMS4wMzQgMjAyMi4zNjUsOTMwLjg3MSAyMDIxLjkxNyw5MzAuODcxQzIwMjEuNzU0LDkzMC44NzEgMjAyMS42NzMsOTMwLjk1MiAyMDIxLjY3Myw5MzEuMTE1TDIwMjAuNjk2LDkzMC42MjdDMjAxOS43Miw5MzAuNzQ5IDIwMTkuMjMxLDkzMC45MTIgMjAxOS4yMzEsOTMxLjExNUwyMDE4Ljc0Myw5MzAuODcxTDIwMTguNDk5LDkzMC44NzFDMjAxNy42ODUsOTMwLjkxMiAyMDE3LjI3OCw5MzEuMDc1IDIwMTcuMjc4LDkzMS4zNTlDMjAxNi43NDksOTMxLjAzNCAyMDE2LjI2MSw5MzAuODcxIDIwMTUuODE0LDkzMC44NzFDMjAxNS42NTEsOTMwLjg3MSAyMDE1LjU2OSw5MzAuOTUyIDIwMTUuNTY5LDkzMS4xMTVDMjAxNC43NTYsOTMwLjc5IDIwMTQuMTA1LDkzMC42MjcgMjAxMy42MTYsOTMwLjYyN0wyMDEyLjY0LDkzMS4xMTVMMjAxMC40NDIsOTMwLjg3MUwyMDA5LjIyMiw5MzEuMTE1TDIwMDcuNzU3LDkzMC44NzFDMjAwNy4yNjksOTMxLjAzNCAyMDA3LjAyNCw5MzEuMTk3IDIwMDcuMDI0LDkzMS4zNTlMMjAwNi41MzYsOTMxLjExNUwyMDA0LjMzOSw5MzEuMTE1QzIwMDQuMTc2LDkzMS4xMTUgMjAwNC4wOTUsOTMxLjE5NyAyMDA0LjA5NSw5MzEuMzU5QzIwMDMuNTY2LDkzMS4wMzQgMjAwMy4wNzgsOTMwLjg3MSAyMDAyLjYzLDkzMC44NzFMMjAwMi4zODYsOTMwLjg3MUMyMDAyLjIyMyw5MzAuODcxIDIwMDIuMTQyLDkzMC45NTIgMjAwMi4xNDIsOTMxLjExNUwyMDAxLjY1Myw5MzAuODcxQzIwMDEuMTI0LDkzMC44NzEgMjAwMC43MTcsOTMwLjk1MiAyMDAwLjQzMyw5MzEuMTE1TDE5OTguOTY4LDkzMC44NzFMMTk5Ny41MDMsOTMwLjg3MUMxOTk3LjEzNyw5MzAuODcxIDE5OTYuODExLDkzMC45NTIgMTk5Ni41MjYsOTMxLjExNUMxOTk2LjI0Miw5MzAuOTUyIDE5OTUuOTE2LDkzMC44NzEgMTk5NS41NSw5MzAuODcxTDE5OTQuMzI5LDkzMC44NzFDMTk5NC4xNjYsOTMwLjg3MSAxOTk0LjA4NSw5MzAuOTUyIDE5OTQuMDg1LDkzMS4xMTVDMTk5My43NTksOTMwLjk1MiAxOTkzLjUxNSw5MzAuODcxIDE5OTMuMzUzLDkzMC44NzFDMTk5Mi44MjQsOTMwLjg3MSAxOTkxLjQ0LDkzMC43OSAxOTg5LjIwMiw5MzAuNjI3TDE5ODkuMjAyLDkzMC44NzFMMTk4OC43MTQsOTMwLjYyN0MxOTg3LjYxNSw5MzAuNzkgMTk4Ny4wNDYsOTMxLjAzNCAxOTg3LjAwNSw5MzEuMzU5QzE5ODYuNDc2LDkzMS4wMzQgMTk4NS45ODgsOTMwLjg3MSAxOTg1LjU0LDkzMC44NzFMMTk4My4zNDMsOTMwLjg3MUMxOTgzLjE4LDkzMC44NzEgMTk4My4wOTksOTMwLjk1MiAxOTgzLjA5OSw5MzEuMTE1QzE5ODIuNzczLDkzMC45NTIgMTk4Mi4wNDEsOTMwLjc5IDE5ODAuOTAxLDkzMC42MjdDMTk3OS40NzcsOTMwLjc5IDE5NzguMjU3LDkzMC44NzEgMTk3Ny4yMzksOTMwLjg3MUwxOTc2LjUwNyw5MzAuODcxQzE5NzYuMzQ0LDkzMC44NzEgMTk3Ni4yNjMsOTMwLjk1MiAxOTc2LjI2Myw5MzEuMTE1QzE5NzUuOTc4LDkzMC45NTIgMTk3NS4wMDEsOTMwLjc5IDE5NzMuMzMzLDkzMC42MjdDMTk3Mi4zNTYsOTMwLjg3MSAxOTcxLjg2OCw5MzEuMTE1IDE5NzEuODY4LDkzMS4zNTlMMTk3MC4xNTksOTMxLjExNUwxOTY3LjcxOCw5MzEuMTE1TDE5NjcuMjMsOTMxLjM1OUMxOTY3LjIzLDkzMS4yMzcgMTk2Ni45ODUsOTMwLjk5MyAxOTY2LjQ5Nyw5MzAuNjI3QzE5NjYuMDksOTMwLjg3MSAxOTY1LjE5NSw5MzEuMTE1IDE5NjMuODEyLDkzMS4zNTlMMTk2Mi41OTEsOTMwLjYyN0wxOTYyLjM0Nyw5MzAuNjI3QzE5NjEuNjk2LDkzMC45NTIgMTk2MS4zNyw5MzEuMTk3IDE5NjEuMzcsOTMxLjM1OUMxOTYwLjg0MSw5MzEuMDM0IDE5NjAuMzUzLDkzMC44NzEgMTk1OS45MDUsOTMwLjg3MUwxOTU5LjkwNSw5MzEuMTE1TDE5NTkuNDE3LDkzMC44NzFMMTk1OC42ODUsOTMwLjg3MUwxOTU4LjE5Niw5MzEuMTE1QzE5NTcuNzA4LDkzMC4zODMgMTk1Ny40NjQsOTI5LjgxMyAxOTU3LjQ2NCw5MjkuNDA2QzE5NTcuNjI3LDkyNy4zNzIgMTk1Ny43MDgsOTI2LjE1MSAxOTU3LjcwOCw5MjUuNzQ0QzE5NTcuNzA4LDkyNC45MyAxOTU3LjU0NSw5MjQuNTIzIDE5NTcuMjIsOTI0LjUyM0MxOTU3LjU0NSw5MjMuODcyIDE5NTcuNzA4LDkyMy4zMDMgMTk1Ny43MDgsOTIyLjgxNEwxOTU3LjQ2NCw5MjIuODE0TDE5NTcuNzA4LDkyMi4zMjZDMTk1Ny43MDgsOTIxLjc1NiAxOTU3LjYyNyw5MjEuMDI0IDE5NTcuNDY0LDkyMC4xMjlMMTk1Ny43MDgsOTE4LjQyQzE5NTcuNTQ1LDkxNi44NzQgMTk1Ny40NjQsOTE1LjMyNyAxOTU3LjQ2NCw5MTMuNzgxTDE5NTcuNDY0LDkxMy41MzdDMTk1Ny40NjQsOTEzLjM3NCAxOTU3LjM4Myw5MTMuMjkzIDE5NTcuMjIsOTEzLjI5M0MxOTU3LjU0NSw5MTIuNzY0IDE5NTcuNzA4LDkxMi4zNTcgMTk1Ny43MDgsOTEyLjA3MkMxOTU3LjM4Myw5MTEuNTQzIDE5NTcuMjIsOTExLjEzNiAxOTU3LjIyLDkxMC44NTJMMTk1Ny40NjQsOTA3LjQzNEwxOTU3LjIyLDkwNy40MzRDMTk1Ny41NDUsOTA2LjkwNSAxOTU3LjcwOCw5MDYuNDE2IDE5NTcuNzA4LDkwNS45NjlMMTk1Ny43MDgsOTAzLjc3MUMxOTU3LjcwOCw5MDIuOTU4IDE5NTcuNTQ1LDkwMi41NTEgMTk1Ny4yMiw5MDIuNTUxTDE5NTcuNDY0LDkwMi4wNjJDMTk1Ny40NjQsOTAxLjQ5MyAxOTU3LjM4Myw5MDAuNzYgMTk1Ny4yMiw4OTkuODY1QzE5NTcuNzA4LDg5OS4wMTEgMTk1Ny45NTIsODk4LjE5NyAxOTU3Ljk1Miw4OTcuNDI0QzE5NTcuOTUyLDg5Ny4yNjEgMTk1Ny44NzEsODk3LjE4IDE5NTcuNzA4LDg5Ny4xOEwxOTU3Ljk1Miw4OTYuNjkxTDE5NTcuOTUyLDg5NS45NTlDMTk1Ny42MjcsODk1LjMwOCAxOTU3LjM4Myw4OTQuOTgyIDE5NTcuMjIsODk0Ljk4MkwxOTU3LjQ2NCw4OTQuNDk0TDE5NTcuNDY0LDg5My43NjJDMTk1Ny40NjQsODkzLjU5OSAxOTU3LjM4Myw4OTMuNTE4IDE5NTcuMjIsODkzLjUxOEMxOTU3LjcwOCw4OTIuNDYgMTk1Ny45NTIsODkxLjcyNyAxOTU3Ljk1Miw4OTEuMzJMMTk1Ny45NTIsODkxLjA3NkMxOTU3LjYyNyw4OTAuNDI1IDE5NTcuMzgzLDg5MC4xIDE5NTcuMjIsODkwLjFDMTk1Ny41NDUsODg5LjU3MSAxOTU3LjcwOCw4ODkuMDgyIDE5NTcuNzA4LDg4OC42MzVMMTk1Ny43MDgsODg3LjY1OEMxOTU3LjcwOCw4ODcuMDg5IDE5NTcuNjI3LDg4Ni4zNTYgMTk1Ny40NjQsODg1LjQ2MUMxOTU3LjYyNyw4ODUuMjE3IDE5NTcuNzA4LDg4NC43MjggMTk1Ny43MDgsODgzLjk5NkwxOTU3LjQ2NCw4ODMuOTk2TDE5NTcuNzA4LDg4My41MDhMMTk1Ny43MDgsODgzLjI2NEMxOTU3LjcwOCw4ODIuMTI0IDE5NTcuNTQ1LDg4MS41NTUgMTk1Ny4yMiw4ODEuNTU1QzE5NTcuNTQ1LDg4MC43NDEgMTk1Ny43ODksODgwLjMzNCAxOTU3Ljk1Miw4ODAuMzM0TDE5NTcuNzA4LDg3OS44NDZMMTk1Ny43MDgsODc4LjEzN0MxOTU3LjcwOCw4NzcuOTc0IDE5NTcuNTQ1LDg3Ny4zMjMgMTk1Ny4yMiw4NzYuMTg0QzE5NTcuMzQyLDg3NS4yMDcgMTk1Ny41ODYsODc0LjcxOSAxOTU3Ljk1Miw4NzQuNzE5QzE5NTcuNjI3LDg3My45MDUgMTk1Ny4zODMsODczLjQ5OCAxOTU3LjIyLDg3My40OThDMTk1Ny41NDUsODcyLjY0NCAxOTU3LjcwOCw4NzEuOTkyIDE5NTcuNzA4LDg3MS41NDVDMTk1Ny41NDUsODcxLjA1NyAxOTU3LjM4Myw4NzAuODEyIDE5NTcuMjIsODcwLjgxMkMxOTU3LjU0NSw4NzAuMjg0IDE5NTcuNzA4LDg2OS44NzcgMTk1Ny43MDgsODY5LjU5MkwxOTU3LjQ2NCw4NjguNjE1TDE5NTcuNzA4LDg2OC4xMjdMMTk1Ny4yMiw4NjYuOTA2QzE5NTcuMzQyLDg2Ni4yNTUgMTk1Ny41MDUsODY1LjkzIDE5NTcuNzA4LDg2NS45M0wxOTU3LjQ2NCw4NjQuOTUzTDE5NTcuNzA4LDg2Mi41MTJDMTk1Ny41NDUsODYyLjAyMyAxOTU3LjM4Myw4NjEuNzc5IDE5NTcuMjIsODYxLjc3OUwxOTU3LjQ2NCw4NTguODVMMTk1Ny40NjQsODU1LjY3NkMxOTU3LjQ2NCw4NTUuMTA2IDE5NTcuNTQ1LDg1NC4zNzQgMTk1Ny43MDgsODUzLjQ3OEMxOTU3LjU4Niw4NTIuODI3IDE5NTcuNDIzLDg1Mi41MDIgMTk1Ny4yMiw4NTIuNTAyTDE5NTcuNzA4LDg1MS41MjVDMTk1Ny4zODMsODUwLjk5NiAxOTU3LjIyLDg1MC41MDggMTk1Ny4yMiw4NTAuMDYxTDE5NTcuMjIsODQ5LjgxNkwxOTU3LjcwOCw4NDguMTA3TDE5NTcuMjIsODQ3LjEzMUMxOTU3LjQ2NCw4NDcuMTMxIDE5NTcuOTUyLDg0Ni4zOTggMTk1OC42ODUsODQ0LjkzNEwxOTU5LjE3Myw4NDQuOTM0TDE5NjAuMzk0LDg0NS4xNzhDMTk2MS4wNDUsODQ1LjA1NiAxOTYxLjM3LDg0NC44OTMgMTk2MS4zNyw4NDQuNjg5Wk0xOTY2LjAwOSw4NTUuNjc2TDE5NjYuMjUzLDg1Ny4zODVDMTk2Ni4wOSw4NTguMjggMTk2Ni4wMDksODU5LjAxMiAxOTY2LjAwOSw4NTkuNTgyQzE5NjYuOTg1LDg2MC41MTggMTk2Ny43MTgsODYxLjY1NyAxOTY4LjIwNiw4NjNDMTk2OC42MTMsODYzIDE5NzAuMTU5LDg2NS4xMTYgMTk3Mi44NDUsODY5LjM0OEMxOTcyLjg0NSw4NjkuOTU4IDE5NzMuNDk2LDg3MC45MzUgMTk3NC43OTgsODcyLjI3N0MxOTc0Ljc5OCw4NzIuNDgxIDE5NzUuMjA1LDg3My4yMTMgMTk3Ni4wMTksODc0LjQ3NUMxOTc1LjY5Myw4NzQuNTE1IDE5NzUuNTMsODc0LjY3OCAxOTc1LjUzLDg3NC45NjNMMTk3NS41Myw4NzUuNDUxQzE5NzUuNTMsODc1LjY1NSAxOTc2LjE4MSw4NzUuOTggMTk3Ny40ODMsODc2LjQyOEMxOTc3LjQ4Myw4NzYuNjcyIDE5NzguMTM0LDg3Ny40ODYgMTk3OS40MzcsODc4Ljg2OUwxOTc5LjE5Miw4ODAuMDlDMTk3OS4xOTIsODgwLjQxNSAxOTc5LjkyNSw4ODEuMzkyIDE5ODEuMzksODgzLjAyQzE5ODEuMzksODgzLjI2NCAxOTgyLjA0MSw4ODMuOTE1IDE5ODMuMzQzLDg4NC45NzNDMTk4NC4xNTcsODg3LjI1MSAxOTg0LjU2NCw4ODguNTUzIDE5ODQuNTY0LDg4OC44NzlDMTk4NC40MDEsODg5LjIwNCAxOTg0LjMxOSw4ODkuNDQ5IDE5ODQuMzE5LDg4OS42MTFMMTk4Mi44NTUsODg5LjYxMUMxOTgyLjUyOSw4ODkuNjUyIDE5ODIuMzY2LDg4OS44MTUgMTk4Mi4zNjYsODkwLjFDMTk4Mi41MjksODkwLjk1NCAxOTgyLjYxLDg5MS40NDIgMTk4Mi42MSw4OTEuNTY0QzE5ODAuNzc5LDg5NC4zMzEgMTk3OS40NzcsODk1LjcxNSAxOTc4LjcwNCw4OTUuNzE1TDE5NzguNzA0LDg5Ni4yMDNDMTk3OC43MDQsODk3LjAxNyAxOTc4Ljg0Nyw4OTcuNDI0IDE5NzkuMTMxLDg5Ny40MjRDMTk3Ni44OTMsOTAwLjM1MyAxOTc1Ljc3NCw5MDIuMTQ0IDE5NzUuNzc0LDkwMi43OTVDMTk3NS43NzQsOTAyLjk5OCAxOTc0Ljg3OSw5MDQuMDU2IDE5NzMuMDg5LDkwNS45NjlDMTk3My4wODksOTA2LjYyIDE5NzIuMTEyLDkwOC4wODUgMTk3MC4xNTksOTEwLjM2M0MxOTY5LjM0NSw5MTMuMjkzIDE5NjguMjg3LDkxNC43NTggMTk2Ni45ODUsOTE0Ljc1OEMxOTY2LjgyMyw5MTYuMDYgMTk2Ni40OTcsOTE2Ljk1NSAxOTY2LjAwOSw5MTcuNDQzTDE5NjYuMjUzLDkxOS4xNTJMMTk2Ni4wMDksOTIxLjM1QzE5NjYuMTMxLDkyMS45NiAxOTY2Ljk0NSw5MjIuNjkyIDE5NjguNDUsOTIzLjU0N0MxOTY4LjQ1LDkyNC4yMzkgMTk2OS43NTIsOTI0LjgwOCAxOTcyLjM1Niw5MjUuMjU2QzE5NzIuMzU2LDkyNS41ODEgMTk3Mi42MDEsOTI1Ljc0NCAxOTczLjA4OSw5MjUuNzQ0QzE5NzUuODU2LDkyNS4yOTcgMTk3Ny4yMzksOTI0Ljg5IDE5NzcuMjM5LDkyNC41MjNMMTk3OC40Niw5MjQuNzY4TDE5NzguNzA0LDkyNC43NjhDMTk4MC42NTcsOTIzLjQyNSAxOTgxLjYzNCw5MjIuMzY3IDE5ODEuNjM0LDkyMS41OTRDMTk4Mi4wODEsOTIwLjQxNCAxOTgzLjEzOSw5MTguODY3IDE5ODQuODA4LDkxNi45NTVDMTk4NC44MDgsOTE2LjI2MyAxOTg1LjM3Nyw5MTUuNDUgMTk4Ni41MTcsOTE0LjUxNEwxOTg2LjUxNyw5MTMuMjkzQzE5ODcuMDg2LDkxMy4yOTMgMTk4OC4wNjMsOTEyLjA3MiAxOTg5LjQ0Niw5MDkuNjMxQzE5OTAuMjYsOTA5LjYzMSAxOTkwLjY2Nyw5MDguNDkyIDE5OTAuNjY3LDkwNi4yMTNDMTk5MC41MDQsOTA1LjcyNSAxOTkwLjM0Miw5MDUuNDggMTk5MC4xNzksOTA1LjQ4TDE5OTAuNDIzLDkwNC45OTJDMTk5MC40MjMsOTA0LjQyMyAxOTkwLjM0Miw5MDMuNjkgMTk5MC4xNzksOTAyLjc5NUMxOTkwLjY2Nyw5MDEuOTQgMTk5MC45MTEsOTAxLjEyNyAxOTkwLjkxMSw5MDAuMzUzQzE5OTAuOTExLDkwMC4xOTEgMTk5MC44Myw5MDAuMTA5IDE5OTAuNjY3LDkwMC4xMDlMMTk5MC45MTEsODk5LjYyMUwxOTkwLjkxMSw4OTguODg5QzE5OTAuNTg2LDg5OC4yMzggMTk5MC4zNDIsODk3LjkxMiAxOTkwLjE3OSw4OTcuOTEyTDE5OTAuNDIzLDg5Ny40MjRMMTk5MC40MjMsODk2LjY5MUMxOTkwLjQyMyw4OTYuNTI5IDE5OTAuMzQyLDg5Ni40NDcgMTk5MC4xNzksODk2LjQ0N0MxOTkwLjY2Nyw4OTUuMzg5IDE5OTAuOTExLDg5NC42NTcgMTk5MC45MTEsODk0LjI1TDE5OTAuOTExLDg5NC4wMDZDMTk5MC41ODYsODkzLjM1NSAxOTkwLjM0Miw4OTMuMDI5IDE5OTAuMTc5LDg5My4wMjlDMTk5MC41MDQsODkyLjUgMTk5MC42NjcsODkyLjAxMiAxOTkwLjY2Nyw4OTEuNTY0TDE5OTAuNjY3LDg5MC41ODhDMTk5MC42NjcsODkwLjAxOCAxOTkwLjU4Niw4ODkuMjg2IDE5OTAuNDIzLDg4OC4zOTFDMTk5MC41ODYsODg4LjE0NiAxOTkwLjY2Nyw4ODcuNjU4IDE5OTAuNjY3LDg4Ni45MjZMMTk5MC40MjMsODg2LjkyNkwxOTkwLjY2Nyw4ODYuNDM3TDE5OTAuNjY3LDg4Ni4xOTNDMTk5MC42NjcsODg1LjA1NCAxOTkwLjUwNCw4ODQuNDg0IDE5OTAuMTc5LDg4NC40ODRDMTk5MC41MDQsODgzLjY3MSAxOTkwLjc0OCw4ODMuMjY0IDE5OTAuOTExLDg4My4yNjRMMTk5MC42NjcsODgyLjc3NUwxOTkwLjY2Nyw4ODEuMDY2QzE5OTAuNjY3LDg4MC45MDQgMTk5MC41MDQsODgwLjI1MyAxOTkwLjE3OSw4NzkuMTEzQzE5OTAuMzAxLDg3OC4xMzcgMTk5MC41NDUsODc3LjY0OCAxOTkwLjkxMSw4NzcuNjQ4QzE5OTAuNTg2LDg3Ni44MzUgMTk5MC4zNDIsODc2LjQyOCAxOTkwLjE3OSw4NzYuNDI4QzE5OTAuNTA0LDg3NS41NzMgMTk5MC42NjcsODc0LjkyMiAxOTkwLjY2Nyw4NzQuNDc1QzE5OTAuNTA0LDg3My45ODYgMTk5MC4zNDIsODczLjc0MiAxOTkwLjE3OSw4NzMuNzQyQzE5OTAuNTA0LDg3My4yMTMgMTk5MC42NjcsODcyLjgwNiAxOTkwLjY2Nyw4NzIuNTIxTDE5OTAuNDIzLDg3MS41NDVMMTk5MC42NjcsODcxLjA1N0MxOTkwLjU0NSw4NzAuNDA2IDE5OTAuMzgyLDg3MC4wOCAxOTkwLjE3OSw4NzAuMDhMMTk5MC40MjMsODY4Ljg1OUwxOTkwLjQyMyw4NjguMzcxTDE5ODcuOTgxLDg2My43MzJMMTk4Ni43NjEsODYzLjQ4OEwxOTg2Ljc2MSw4NjEuNzc5QzE5ODQuNDgyLDg1OS4wMTIgMTk4My4zNDMsODU3LjU0OCAxOTgzLjM0Myw4NTcuMzg1QzE5ODIuODU1LDg1Ny4zODUgMTk4Mi40NDgsODU2LjMyNyAxOTgyLjEyMiw4NTQuMjExQzE5ODEuMzA4LDg1NC4yMTEgMTk4MC4yNSw4NTMuMzk3IDE5NzguOTQ4LDg1MS43N0MxOTc4LjM3OSw4NTEuNzcgMTk3Ny4wNzcsODUxLjM2MyAxOTc1LjA0Miw4NTAuNTQ5QzE5NzAuNjA3LDg1MC45NTYgMTk2Ny45MjEsODUyLjQyMSAxOTY2Ljk4NSw4NTQuOTQzQzE5NjYuMzM0LDg1NS4wMjUgMTk2Ni4wMDksODU1LjI2OSAxOTY2LjAwOSw4NTUuNjc2Wk0xOTk3LjI1OSw4NjguNjE1TDE5OTcuMjU5LDg3MC4wOEMxOTk3LjI1OSw4NzAuMjQzIDE5OTcuMzQsODcwLjMyNCAxOTk3LjUwMyw4NzAuMzI0TDE5OTYuNzcxLDg3MS41NDVDMTk5Ny4wMTUsODczLjQ5OCAxOTk3LjI1OSw4NzQuNDc1IDE5OTcuNTAzLDg3NC40NzVDMTk5Ny4xNzcsODc1LjI4OCAxOTk3LjAxNSw4NzUuOTM5IDE5OTcuMDE1LDg3Ni40MjhDMTk5Ny4zNCw4NzguMTM3IDE5OTcuNTAzLDg3OS4wMzIgMTk5Ny41MDMsODc5LjExM0MxOTk3LjE3Nyw4NzkuNjQyIDE5OTcuMDE1LDg4MC4wNDkgMTk5Ny4wMTUsODgwLjMzNEMxOTk3LjM0LDg4MC44NjMgMTk5Ny41MDMsODgxLjM1MSAxOTk3LjUwMyw4ODEuNzk5QzE5OTcuMDE1LDg4My4zNDUgMTk5Ni43NzEsODg0LjMyMiAxOTk2Ljc3MSw4ODQuNzI4TDE5OTcuMDE1LDg4NC43MjhMMTk5Ni43NzEsODg1LjIxN0wxOTk2Ljc3MSw4ODUuNzA1QzE5OTYuODExLDg4Ni42NDEgMTk5Ny4wNTUsODg3LjUzNiAxOTk3LjUwMyw4ODguMzkxQzE5OTcuMTc3LDg4OS4wNDIgMTk5Ny4wMTUsODg5LjkzNyAxOTk3LjAxNSw4OTEuMDc2TDE5OTcuMDE1LDg5My4wMjlDMTk5Ny4wMTUsODkzLjE5MiAxOTk3LjA5Niw4OTMuMjczIDE5OTcuMjU5LDg5My4yNzNMMTk5Ny4wMTUsODkzLjc2MkwxOTk3LjAxNSw4OTQuMDA2QzE5OTcuMDU1LDg5NC44MiAxOTk3LjIxOCw4OTUuMjI3IDE5OTcuNTAzLDg5NS4yMjdMMTk5Ny4yNTksODk1LjcxNUwxOTk3LjI1OSw4OTcuNDI0QzE5OTcuMjU5LDg5Ny41ODcgMTk5Ny4zNCw4OTcuNjY4IDE5OTcuNTAzLDg5Ny42NjhMMTk5Ny4wMTUsODk4LjY0NUwxOTk3LjI1OSw4OTkuODY1QzE5OTYuOTMzLDkwMi4zMDcgMTk5Ni43NzEsOTA0LjA5NyAxOTk2Ljc3MSw5MDUuMjM2TDE5OTcuMDE1LDkwNS4yMzZMMTk5Ni43NzEsOTA1LjcyNUMxOTk3LjEzNyw5MDguMjQ3IDE5OTguNzY0LDkxMC45MzMgMjAwMS42NTMsOTEzLjc4MUMyMDAzLjI4MSw5MTYuMTAxIDIwMDQuMDk1LDkxNy42NDcgMjAwNC4wOTUsOTE4LjQyQzIwMDQuMDk1LDkyMC4yOTIgMjAwNS44MDQsOTIyLjMyNiAyMDA5LjIyMiw5MjQuNTIzTDIwMTQuMTA1LDkyNS45ODhMMjAxNC4zNDksOTI1Ljk4OEMyMDE4Ljc0Myw5MjQuNzY4IDIwMjAuOTQsOTIzLjM4NCAyMDIwLjk0LDkyMS44MzhDMjAyMS4yMjUsOTIxLjgzOCAyMDIxLjU1MSw5MjAuODYxIDIwMjEuOTE3LDkxOC45MDhMMjAyMS45MTcsOTE4LjY2NEMyMDIxLjQ2OSw5MTguMTM1IDIwMjAuOSw5MTYuNDI2IDIwMjAuMjA4LDkxMy41MzdDMjAxNy40NDEsOTEyLjA3MiAyMDE2LjA1OCw5MDkuOTU2IDIwMTYuMDU4LDkwNy4xODlDMjAxNC41OTMsOTA3LjE4OSAyMDEzLjEyOCw5MDQuOTkyIDIwMTEuNjYzLDkwMC41OThDMjAwOS4zMDMsODk4LjY4NSAyMDA3LjY3Niw4OTYuMjQ0IDIwMDYuNzgsODkzLjI3M0MyMDA0Ljg2OCw4OTEuNjQ2IDIwMDMuODkxLDg5MC41ODggMjAwMy44NTEsODkwLjFDMjAwNC4wMTMsODg5LjIwNCAyMDA0LjA5NSw4ODguNTUzIDIwMDQuMDk1LDg4OC4xNDZDMjAwMy44NTEsODg4LjE0NiAyMDAzLjYwNiw4ODcuODIxIDIwMDMuMzYyLDg4Ny4xN0MyMDA0LjI5OCw4ODYuMTkzIDIwMDUuMTkzLDg4NC45NzMgMjAwNi4wNDgsODgzLjUwOEMyMDA2LjY5OSw4ODMuNTA4IDIwMDcuMTA2LDg4Mi42OTQgMjAwNy4yNjksODgxLjA2NkMyMDA4LjA0Miw4ODEuMDY2IDIwMDguNzc0LDg3OS42ODMgMjAwOS40NjYsODc2LjkxNkMyMDEwLjQ4Myw4NzYuMzA2IDIwMTEuNTQxLDg3NS4wODUgMjAxMi42NCw4NzMuMjU0QzIwMTMuNDU0LDg3My4yNTQgMjAxMy44Niw4NzMuMDkxIDIwMTMuODYsODcyLjc2NkwyMDEzLjg2LDg3Mi4wMzNDMjAxMy44Niw4NzEuODcgMjAxMy43NzksODcxLjc4OSAyMDEzLjYxNiw4NzEuNzg5TDIwMTkuNDc2LDg2Mi4wMjNDMjAyMC45NCw4NTkuOTA4IDIwMjEuNjczLDg1OC4zNjEgMjAyMS42NzMsODU3LjM4NUMyMDIxLjY3Myw4NTYuNTMgMjAyMC43NzgsODU0LjkwMyAyMDE4Ljk4Nyw4NTIuNTAyQzIwMTguMTc0LDg1Mi4zOCAyMDE3LjUyMyw4NTEuODkyIDIwMTcuMDM0LDg1MS4wMzdMMjAxNS4zMjUsODUxLjAzN0MyMDE0LjY3NCw4NTEuMDM3IDIwMTQuMDIzLDg1MS4xMTggMjAxMy4zNzIsODUxLjI4MUMyMDEyLjcyMSw4NTEuMTE4IDIwMTIuMTUxLDg1MS4wMzcgMjAxMS42NjMsODUxLjAzN0MyMDA5LjUwNyw4NTEuMzYzIDIwMDcuMzA5LDg1My4zMTYgMjAwNS4wNzEsODU2Ljg5NkMyMDA0LjYyNCw4NTYuODk2IDIwMDMuODkxLDg1Ny45NTQgMjAwMi44NzQsODYwLjA3QzIwMDIuMjIzLDg2MC40NzcgMjAwMS41NzIsODYxLjg2MSAyMDAwLjkyMSw4NjQuMjIxQzE5OTkuNzgyLDg2NC4yMjEgMTk5OC43MjQsODY1LjUyMyAxOTk3Ljc0Nyw4NjguMTI3QzE5OTcuNDIyLDg2OC4xNjggMTk5Ny4yNTksODY4LjMzIDE5OTcuMjU5LDg2OC42MTVaIiBzdHlsZT0iZmlsbDpyZ2IoMTI4LDEyOCwxMjgpO2ZpbGwtcnVsZTpub256ZXJvOyIvPgogICAgICAgICAgICA8cGF0aCBkPSJNMjAzMy4zOTIsODQ0LjY4OUMyMDM0LjE2NSw4NDUuMDE1IDIwMzUuMTQxLDg0NS4xNzggMjAzNi4zMjEsODQ1LjE3OEMyMDM2LjUyNSw4NDUuMTc4IDIwMzcuMzM5LDg0NS4wOTYgMjAzOC43NjMsODQ0LjkzNEMyMDM5LjQxNCw4NDUuMDU2IDIwMzkuNzM5LDg0NS4yMTggMjAzOS43MzksODQ1LjQyMkMyMDQwLjg3OSw4NDUuMjU5IDIwNDEuNjExLDg0NS4wOTYgMjA0MS45MzcsODQ0LjkzNEwyMDQzLjY0Niw4NDUuMTc4QzIwNDQuMDUyLDg0NS4xNzggMjA0NC43MDQsODQ1LjA5NiAyMDQ1LjU5OSw4NDQuOTM0QzIwNDYuNDUzLDg0NS4wOTYgMjA0Ny4yNjcsODQ1LjE3OCAyMDQ4LjA0LDg0NS4xNzhDMjA0OS4zNDIsODQ1LjE3OCAyMDQ5Ljk5Myw4NDUuMDE1IDIwNDkuOTkzLDg0NC42ODlDMjA1MC42MDQsODQ1LjAxNSAyMDUxLjMzNiw4NDUuMTc4IDIwNTIuMTksODQ1LjE3OEwyMDUyLjY3OSw4NDQuOTM0TDIwNTMuMTY3LDg0NS4xNzhDMjA1My44MTgsODQ1LjA1NiAyMDU0LjE0NCw4NDQuODkzIDIwNTQuMTQ0LDg0NC42ODlMMjA1NS4zNjQsODQ0LjkzNEwyMDU2LjM0MSw4NDQuOTM0QzIwNTcuMTU1LDg0NC45MzQgMjA1OC4zNzUsODQ1LjAxNSAyMDYwLjAwMyw4NDUuMTc4TDIwNjAuMDAzLDg0NC45MzRMMjA2MC40OTEsODQ1LjE3OEMyMDYxLjMwNSw4NDUuMTc4IDIwNjEuNzEyLDg0NS4wMTUgMjA2MS43MTIsODQ0LjY4OUMyMDYyLjY4OSw4NDUuMDE1IDIwNjMuOTA5LDg0NS4xNzggMjA2NS4zNzQsODQ1LjE3OEMyMDY1Ljg2Miw4NDUuMDE1IDIwNjYuMTA2LDg0NC44NTIgMjA2Ni4xMDYsODQ0LjY4OUMyMDY2LjYzNSw4NDUuMDE1IDIwNjcuMTI0LDg0NS4xNzggMjA2Ny41NzEsODQ1LjE3OEwyMDY3LjgxNSw4NDUuMTc4TDIwNjkuMjgsODQ0LjkzNEMyMDY5LjU2NSw4NDUuMDk2IDIwNjkuOTcyLDg0NS4xNzggMjA3MC41MDEsODQ1LjE3OEwyMDcxLjQ3OCw4NDQuNjg5QzIwNzIuODYxLDg0NC44NTIgMjA3NCw4NDQuOTM0IDIwNzQuODk2LDg0NC45MzRDMjA3NS4wNTgsODQ0LjkzNCAyMDc1LjE0LDg0NC44NTIgMjA3NS4xNCw4NDQuNjg5QzIwNzUuNzkxLDg0NS4wMTUgMjA3Ni42ODYsODQ1LjE3OCAyMDc3LjgyNSw4NDUuMTc4TDIwNzguODAyLDg0NS4xNzhDMjA3OC45NjUsODQ1LjE3OCAyMDc5LjA0Niw4NDUuMDk2IDIwNzkuMDQ2LDg0NC45MzRMMjA3OS41MzQsODQ1LjE3OEwyMDgxLjczMSw4NDUuMTc4QzIwODIuNTQ1LDg0NS4xNzggMjA4Mi45NTIsODQ1LjAxNSAyMDgyLjk1Miw4NDQuNjg5TDIwODMuOTI5LDg0NS4xNzhDMjA4NS4yMzEsODQ1LjA1NiAyMDg1Ljg4Miw4NDQuODkzIDIwODUuODgyLDg0NC42ODlDMjA4Ni42MTQsODQ1LjAxNSAyMDg3LjQyOCw4NDUuMTc4IDIwODguMzIzLDg0NS4xNzhMMjA4OC4zMjMsODQ0LjkzNEwyMDg4LjgxMiw4NDUuMTc4TDIwODkuNTQ0LDg0NS4xNzhDMjA4OS43MDcsODQ1LjE3OCAyMDg5Ljc4OCw4NDUuMDk2IDIwODkuNzg4LDg0NC45MzRMMjA5MC4yNzYsODQ1LjE3OEwyMDkxLjQ5Nyw4NDUuMTc4QzIwOTIuMzExLDg0NS4xNzggMjA5Mi43MTgsODQ1LjAxNSAyMDkyLjcxOCw4NDQuNjg5QzIwOTMuMjQ3LDg0NS4wMTUgMjA5My43MzUsODQ1LjE3OCAyMDk0LjE4Myw4NDUuMTc4TDIwOTQuOTE1LDg0NS4xNzhDMjA5NS43MjksODQ1LjE3OCAyMDk2LjEzNiw4NDUuMDE1IDIwOTYuMTM2LDg0NC42ODlDMjA5OC4yNTIsODQ1LjA1NiAyMDk5LjMxLDg0NS4zIDIwOTkuMzEsODQ1LjQyMkMyMTAwLjEyMyw4NDUuMDk2IDIxMDAuNTMsODQ0Ljg1MiAyMTAwLjUzLDg0NC42ODlMMjEwMS4wMTksODQ0LjkzNEwyMTAxLjc1MSw4NDQuOTM0QzIxMDEuOTE0LDg0NC45MzQgMjEwMS45OTUsODQ0Ljg1MiAyMTAxLjk5NSw4NDQuNjg5QzIxMDIuNDAyLDg0NC42ODkgMjEwMy4wNTMsODQ1LjM0IDIxMDMuOTQ4LDg0Ni42NDNDMjEwMy42MjMsODQ3LjE3MiAyMTAzLjQ2LDg0Ny41NzggMjEwMy40Niw4NDcuODYzQzIxMDMuNjIzLDg0OC4zNTIgMjEwMy43ODYsODQ4LjU5NiAyMTAzLjk0OCw4NDguNTk2QzIxMDMuNDYsODQ5LjQwOSAyMTAzLjIxNiw4NTAuMDYxIDIxMDMuMjE2LDg1MC41NDlDMjEwMy4yNTcsODUxLjIgMjEwMy40MTksODUxLjUyNSAyMTAzLjcwNCw4NTEuNTI1QzIxMDMuMzc5LDg1Mi4wNTQgMjEwMy4yMTYsODUyLjU0MyAyMTAzLjIxNiw4NTIuOTlDMjEwMy4yMTYsODUzLjgwNCAyMTAzLjM3OSw4NTQuMjExIDIxMDMuNzA0LDg1NC4yMTFDMjEwMy4zNzksODU0LjY5OSAyMTAzLjIxNiw4NTUuMjY5IDIxMDMuMjE2LDg1NS45MkMyMTAzLjI1Nyw4NTcuMjIyIDIxMDMuNDE5LDg1Ny44NzMgMjEwMy43MDQsODU3Ljg3M0wyMTAzLjQ2LDg1OC4zNjFMMjEwMy40Niw4NTkuMDk0QzIxMDMuNDYsODU5LjI1NiAyMTAzLjU0MSw4NTkuMzM4IDIxMDMuNzA0LDg1OS4zMzhMMjEwMy4yMTYsODYxLjA0N0MyMTAzLjcwNCw4NjEuODYxIDIxMDMuOTQ4LDg2Mi42NzQgMjEwMy45NDgsODYzLjQ4OEMyMTAzLjk0OCw4NjMuOTc3IDIxMDMuNzA0LDg2NS4xMTYgMjEwMy4yMTYsODY2LjkwNkwyMTAzLjIxNiw4NjcuMTVDMjEwMy4yMTYsODY3LjMxMyAyMTAzLjI5Nyw4NjcuMzk1IDIxMDMuNDYsODY3LjM5NUMyMTAzLjI5Nyw4NjcuNzIgMjEwMy4yMTYsODY3Ljk2NCAyMTAzLjIxNiw4NjguMTI3QzIxMDMuNTgyLDg2OS45MTcgMjEwMy44MjYsODcwLjgxMiAyMTAzLjk0OCw4NzAuODEyTDIxMDMuMjE2LDg3Mi4wMzNDMjEwMy40Niw4NzMuOTg2IDIxMDMuNzA0LDg3NC45NjMgMjEwMy45NDgsODc0Ljk2M0MyMTAzLjYyMyw4NzUuNzc3IDIxMDMuNDYsODc2LjQyOCAyMTAzLjQ2LDg3Ni45MTZDMjEwMy40Niw4NzYuOTk3IDIxMDMuNjIzLDg3Ny44OTMgMjEwMy45NDgsODc5LjYwMkMyMTAzLjYyMyw4ODAuMTMxIDIxMDMuNDYsODgwLjUzNyAyMTAzLjQ2LDg4MC44MjJDMjEwMy43ODYsODgxLjM1MSAyMTAzLjk0OCw4ODEuODM5IDIxMDMuOTQ4LDg4Mi4yODdDMjEwMy40Niw4ODMuODMzIDIxMDMuMjE2LDg4NC44MSAyMTAzLjIxNiw4ODUuMjE3TDIxMDMuNDYsODg1LjIxN0wyMTAzLjIxNiw4ODUuNzA1TDIxMDMuMjE2LDg4Ni4xOTNDMjEwMy4yNTcsODg3LjEyOSAyMTAzLjUwMSw4ODguMDI0IDIxMDMuOTQ4LDg4OC44NzlDMjEwMy42MjMsODg5LjUzIDIxMDMuNDYsODkwLjQyNSAyMTAzLjQ2LDg5MS41NjRMMjEwMy40Niw4OTMuNTE4QzIxMDMuNDYsODkzLjY4IDIxMDMuNTQxLDg5My43NjIgMjEwMy43MDQsODkzLjc2MkwyMTAzLjQ2LDg5NC4yNUwyMTAzLjQ2LDg5NC40OTRDMjEwMy41MDEsODk1LjMwOCAyMTAzLjY2Myw4OTUuNzE1IDIxMDMuOTQ4LDg5NS43MTVMMjEwMy43MDQsODk2LjIwM0wyMTAzLjcwNCw4OTcuOTEyQzIxMDMuNzA0LDg5OC4wNzUgMjEwMy43ODYsODk4LjE1NiAyMTAzLjk0OCw4OTguMTU2TDIxMDMuNDYsODk5LjEzM0wyMTAzLjcwNCw5MDAuMzUzQzIxMDMuMzc5LDkwMi43OTUgMjEwMy4yMTYsOTA0LjU4NSAyMTAzLjIxNiw5MDUuNzI1TDIxMDMuNDYsOTA1LjcyNUwyMTAzLjIxNiw5MDYuMjEzQzIxMDMuMzM4LDkwNi44NjQgMjEwMy41MDEsOTA3LjE4OSAyMTAzLjcwNCw5MDcuMTg5QzIxMDMuMzc5LDkwNy43MTggMjEwMy4yMTYsOTA4LjIwNyAyMTAzLjIxNiw5MDguNjU0QzIxMDMuNTQxLDkwOS40NjggMjEwMy43ODYsOTA5Ljg3NSAyMTAzLjk0OCw5MDkuODc1QzIxMDMuNjIzLDkxMC40MDQgMjEwMy40Niw5MTAuODkyIDIxMDMuNDYsOTExLjM0TDIxMDMuNDYsOTEyLjgwNUMyMTAzLjQ2LDkxMi45NjcgMjEwMy41NDEsOTEzLjA0OSAyMTAzLjcwNCw5MTMuMDQ5TDIxMDMuNDYsOTEzLjUzN0wyMTAzLjQ2LDkxNC43NThDMjEwMy40Niw5MTQuOTIxIDIxMDMuNTQxLDkxNS4wMDIgMjEwMy43MDQsOTE1LjAwMkwyMTAzLjQ2LDkxNS40OUMyMTAzLjU0MSw5MTcuMjgxIDIxMDMuNzA0LDkxOC4xNzYgMjEwMy45NDgsOTE4LjE3NkwyMTAzLjcwNCw5MTguNjY0TDIxMDMuNzA0LDkxOS44ODVDMjEwMy43MDQsOTIwLjA0OCAyMTAzLjc4Niw5MjAuMTI5IDIxMDMuOTQ4LDkyMC4xMjlDMjEwMy42MjMsOTIwLjY1OCAyMTAzLjQ2LDkyMS4wNjUgMjEwMy40Niw5MjEuMzVDMjEwMy43ODYsOTIxLjg3OSAyMTAzLjk0OCw5MjIuMzY3IDIxMDMuOTQ4LDkyMi44MTRDMjEwMy45NDgsOTIzLjE0IDIxMDMuNzA0LDkyMy43MSAyMTAzLjIxNiw5MjQuNTIzQzIxMDMuNDE5LDkyNS42NjMgMjEwMy42NjMsOTI2LjIzMiAyMTAzLjk0OCw5MjYuMjMyTDIxMDMuMjE2LDkyOC40M0MyMTAzLjMzOCw5MjkuMDgxIDIxMDMuNTAxLDkyOS40MDYgMjEwMy43MDQsOTI5LjQwNkMyMTAzLjcwNCw5MzAuMTc5IDIxMDIuNzI4LDkzMC44MyAyMTAwLjc3NCw5MzEuMzU5TDIwOTcuMzU2LDkzMC42MjdDMjA5Ni4wNTQsOTMwLjc5IDIwOTUuNDAzLDkzMS4wMzQgMjA5NS40MDMsOTMxLjM1OUMyMDk0Ljg3NCw5MzEuMDM0IDIwOTQuMzg2LDkzMC44NzEgMjA5My45MzksOTMwLjg3MUMyMDkzLjc3Niw5MzAuODcxIDIwOTMuNjk0LDkzMC45NTIgMjA5My42OTQsOTMxLjExNUwyMDkyLjcxOCw5MzAuNjI3QzIwOTEuNzQxLDkzMC43NDkgMjA5MS4yNTMsOTMwLjkxMiAyMDkxLjI1Myw5MzEuMTE1TDIwOTAuNzY1LDkzMC44NzFMMjA5MC41MjEsOTMwLjg3MUMyMDg5LjcwNyw5MzAuOTEyIDIwODkuMyw5MzEuMDc1IDIwODkuMyw5MzEuMzU5QzIwODguNzcxLDkzMS4wMzQgMjA4OC4yODMsOTMwLjg3MSAyMDg3LjgzNSw5MzAuODcxQzIwODcuNjcyLDkzMC44NzEgMjA4Ny41OTEsOTMwLjk1MiAyMDg3LjU5MSw5MzEuMTE1QzIwODYuNzc3LDkzMC43OSAyMDg2LjEyNiw5MzAuNjI3IDIwODUuNjM4LDkzMC42MjdMMjA4NC42NjEsOTMxLjExNUwyMDgyLjQ2NCw5MzAuODcxTDIwODEuMjQzLDkzMS4xMTVMMjA3OS43NzgsOTMwLjg3MUMyMDc5LjI5LDkzMS4wMzQgMjA3OS4wNDYsOTMxLjE5NyAyMDc5LjA0Niw5MzEuMzU5TDIwNzguNTU4LDkzMS4xMTVMMjA3Ni4zNiw5MzEuMTE1QzIwNzYuMTk4LDkzMS4xMTUgMjA3Ni4xMTYsOTMxLjE5NyAyMDc2LjExNiw5MzEuMzU5QzIwNzUuNTg3LDkzMS4wMzQgMjA3NS4wOTksOTMwLjg3MSAyMDc0LjY1MSw5MzAuODcxTDIwNzQuNDA3LDkzMC44NzFDMjA3NC4yNDUsOTMwLjg3MSAyMDc0LjE2Myw5MzAuOTUyIDIwNzQuMTYzLDkzMS4xMTVMMjA3My42NzUsOTMwLjg3MUMyMDczLjE0Niw5MzAuODcxIDIwNzIuNzM5LDkzMC45NTIgMjA3Mi40NTQsOTMxLjExNUwyMDcwLjk4OSw5MzAuODcxTDIwNjkuNTI0LDkzMC44NzFDMjA2OS4xNTgsOTMwLjg3MSAyMDY4LjgzMyw5MzAuOTUyIDIwNjguNTQ4LDkzMS4xMTVDMjA2OC4yNjMsOTMwLjk1MiAyMDY3LjkzOCw5MzAuODcxIDIwNjcuNTcxLDkzMC44NzFMMjA2Ni4zNTEsOTMwLjg3MUMyMDY2LjE4OCw5MzAuODcxIDIwNjYuMTA2LDkzMC45NTIgMjA2Ni4xMDYsOTMxLjExNUMyMDY1Ljc4MSw5MzAuOTUyIDIwNjUuNTM3LDkzMC44NzEgMjA2NS4zNzQsOTMwLjg3MUMyMDY0LjQ3OSw5MzAuODcxIDIwNjMuMzQsOTMwLjc5IDIwNjEuOTU2LDkzMC42MjdDMjA2MC4wMDMsOTMwLjc5IDIwNTkuMDI2LDkzMS4wMzQgMjA1OS4wMjYsOTMxLjM1OUMyMDU4LjQ5Nyw5MzEuMDM0IDIwNTguMDA5LDkzMC44NzEgMjA1Ny41NjIsOTMwLjg3MUwyMDU1LjM2NCw5MzAuODcxQzIwNTUuMjAyLDkzMC44NzEgMjA1NS4xMiw5MzAuOTUyIDIwNTUuMTIsOTMxLjExNUMyMDU0Ljc5NSw5MzAuOTUyIDIwNTQuMDYyLDkzMC43OSAyMDUyLjkyMyw5MzAuNjI3QzIwNTEuNDk5LDkzMC43OSAyMDUwLjI3OCw5MzAuODcxIDIwNDkuMjYxLDkzMC44NzFMMjA0OC41MjgsOTMwLjg3MUMyMDQ4LjM2Niw5MzAuODcxIDIwNDguMjg0LDkzMC45NTIgMjA0OC4yODQsOTMxLjExNUMyMDQ3Ljk5OSw5MzAuOTUyIDIwNDcuMDIzLDkzMC43OSAyMDQ1LjM1NSw5MzAuNjI3QzIwNDQuMzc4LDkzMC44NzEgMjA0My44OSw5MzEuMTE1IDIwNDMuODksOTMxLjM1OUwyMDQyLjE4MSw5MzEuMTE1TDIwMzkuNzM5LDkzMS4xMTVMMjAzOS4yNTEsOTMxLjM1OUMyMDM5LjI1MSw5MzEuMjM3IDIwMzkuMDA3LDkzMC45OTMgMjAzOC41MTksOTMwLjYyN0MyMDM4LjExMiw5MzAuODcxIDIwMzcuMjE3LDkzMS4xMTUgMjAzNS44MzMsOTMxLjM1OUwyMDM0LjYxMiw5MzAuNjI3TDIwMzQuMzY4LDkzMC42MjdDMjAzMy43MTcsOTMwLjk1MiAyMDMzLjM5Miw5MzEuMTk3IDIwMzMuMzkyLDkzMS4zNTlDMjAzMi44NjMsOTMxLjAzNCAyMDMyLjM3NCw5MzAuODcxIDIwMzEuOTI3LDkzMC44NzFMMjAzMS45MjcsOTMxLjExNUwyMDMxLjQzOSw5MzAuODcxTDIwMzAuNzA2LDkzMC44NzFMMjAzMC4yMTgsOTMxLjExNUMyMDI5LjczLDkzMC4zODMgMjAyOS40ODUsOTI5LjgxMyAyMDI5LjQ4NSw5MjkuNDA2QzIwMjkuNjQ4LDkyNy4zNzIgMjAyOS43Myw5MjYuMTUxIDIwMjkuNzMsOTI1Ljc0NEMyMDI5LjczLDkyNC45MyAyMDI5LjU2Nyw5MjQuNTIzIDIwMjkuMjQxLDkyNC41MjNDMjAyOS41NjcsOTIzLjg3MiAyMDI5LjczLDkyMy4zMDMgMjAyOS43Myw5MjIuODE0TDIwMjkuNDg1LDkyMi44MTRMMjAyOS43Myw5MjIuMzI2QzIwMjkuNzMsOTIxLjc1NiAyMDI5LjY0OCw5MjEuMDI0IDIwMjkuNDg1LDkyMC4xMjlMMjAyOS43Myw5MTguNDJDMjAyOS41NjcsOTE2Ljg3NCAyMDI5LjQ4NSw5MTUuMzI3IDIwMjkuNDg1LDkxMy43ODFMMjAyOS40ODUsOTEzLjUzN0MyMDI5LjQ4NSw5MTMuMzc0IDIwMjkuNDA0LDkxMy4yOTMgMjAyOS4yNDEsOTEzLjI5M0MyMDI5LjU2Nyw5MTIuNzY0IDIwMjkuNzMsOTEyLjM1NyAyMDI5LjczLDkxMi4wNzJDMjAyOS40MDQsOTExLjU0MyAyMDI5LjI0MSw5MTEuMTM2IDIwMjkuMjQxLDkxMC44NTJMMjAyOS40ODUsOTA3LjQzNEwyMDI5LjI0MSw5MDcuNDM0QzIwMjkuNTY3LDkwNi45MDUgMjAyOS43Myw5MDYuNDE2IDIwMjkuNzMsOTA1Ljk2OUwyMDI5LjczLDkwMy43NzFDMjAyOS43Myw5MDIuOTU4IDIwMjkuNTY3LDkwMi41NTEgMjAyOS4yNDEsOTAyLjU1MUwyMDI5LjQ4NSw5MDIuMDYyQzIwMjkuNDg1LDkwMS40OTMgMjAyOS40MDQsOTAwLjc2IDIwMjkuMjQxLDg5OS44NjVDMjAyOS43Myw4OTkuMDExIDIwMjkuOTc0LDg5OC4xOTcgMjAyOS45NzQsODk3LjQyNEMyMDI5Ljk3NCw4OTcuMjYxIDIwMjkuODkyLDg5Ny4xOCAyMDI5LjczLDg5Ny4xOEwyMDI5Ljk3NCw4OTYuNjkxTDIwMjkuOTc0LDg5NS45NTlDMjAyOS42NDgsODk1LjMwOCAyMDI5LjQwNCw4OTQuOTgyIDIwMjkuMjQxLDg5NC45ODJMMjAyOS40ODUsODk0LjQ5NEwyMDI5LjQ4NSw4OTMuNzYyQzIwMjkuNDg1LDg5My41OTkgMjAyOS40MDQsODkzLjUxOCAyMDI5LjI0MSw4OTMuNTE4QzIwMjkuNzMsODkyLjQ2IDIwMjkuOTc0LDg5MS43MjcgMjAyOS45NzQsODkxLjMyTDIwMjkuOTc0LDg5MS4wNzZDMjAyOS42NDgsODkwLjQyNSAyMDI5LjQwNCw4OTAuMSAyMDI5LjI0MSw4OTAuMUMyMDI5LjU2Nyw4ODkuNTcxIDIwMjkuNzMsODg5LjA4MiAyMDI5LjczLDg4OC42MzVMMjAyOS43Myw4ODcuNjU4QzIwMjkuNzMsODg3LjA4OSAyMDI5LjY0OCw4ODYuMzU2IDIwMjkuNDg1LDg4NS40NjFDMjAyOS42NDgsODg1LjIxNyAyMDI5LjczLDg4NC43MjggMjAyOS43Myw4ODMuOTk2TDIwMjkuNDg1LDg4My45OTZMMjAyOS43Myw4ODMuNTA4TDIwMjkuNzMsODgzLjI2NEMyMDI5LjczLDg4Mi4xMjQgMjAyOS41NjcsODgxLjU1NSAyMDI5LjI0MSw4ODEuNTU1QzIwMjkuNTY3LDg4MC43NDEgMjAyOS44MTEsODgwLjMzNCAyMDI5Ljk3NCw4ODAuMzM0TDIwMjkuNzMsODc5Ljg0NkwyMDI5LjczLDg3OC4xMzdDMjAyOS43Myw4NzcuOTc0IDIwMjkuNTY3LDg3Ny4zMjMgMjAyOS4yNDEsODc2LjE4NEMyMDI5LjM2Myw4NzUuMjA3IDIwMjkuNjA3LDg3NC43MTkgMjAyOS45NzQsODc0LjcxOUMyMDI5LjY0OCw4NzMuOTA1IDIwMjkuNDA0LDg3My40OTggMjAyOS4yNDEsODczLjQ5OEMyMDI5LjU2Nyw4NzIuNjQ0IDIwMjkuNzMsODcxLjk5MiAyMDI5LjczLDg3MS41NDVDMjAyOS41NjcsODcxLjA1NyAyMDI5LjQwNCw4NzAuODEyIDIwMjkuMjQxLDg3MC44MTJDMjAyOS41NjcsODcwLjI4NCAyMDI5LjczLDg2OS44NzcgMjAyOS43Myw4NjkuNTkyTDIwMjkuNDg1LDg2OC42MTVMMjAyOS43Myw4NjguMTI3TDIwMjkuMjQxLDg2Ni45MDZDMjAyOS4zNjMsODY2LjI1NSAyMDI5LjUyNiw4NjUuOTMgMjAyOS43Myw4NjUuOTNMMjAyOS40ODUsODY0Ljk1M0wyMDI5LjczLDg2Mi41MTJDMjAyOS41NjcsODYyLjAyMyAyMDI5LjQwNCw4NjEuNzc5IDIwMjkuMjQxLDg2MS43NzlMMjAyOS40ODUsODU4Ljg1TDIwMjkuNDg1LDg1NS42NzZDMjAyOS40ODUsODU1LjEwNiAyMDI5LjU2Nyw4NTQuMzc0IDIwMjkuNzMsODUzLjQ3OEMyMDI5LjYwNyw4NTIuODI3IDIwMjkuNDQ1LDg1Mi41MDIgMjAyOS4yNDEsODUyLjUwMkwyMDI5LjczLDg1MS41MjVDMjAyOS40MDQsODUwLjk5NiAyMDI5LjI0MSw4NTAuNTA4IDIwMjkuMjQxLDg1MC4wNjFMMjAyOS4yNDEsODQ5LjgxNkwyMDI5LjczLDg0OC4xMDdMMjAyOS4yNDEsODQ3LjEzMUMyMDI5LjQ4NSw4NDcuMTMxIDIwMjkuOTc0LDg0Ni4zOTggMjAzMC43MDYsODQ0LjkzNEwyMDMxLjE5NCw4NDQuOTM0TDIwMzIuNDE1LDg0NS4xNzhDMjAzMy4wNjYsODQ1LjA1NiAyMDMzLjM5Miw4NDQuODkzIDIwMzMuMzkyLDg0NC42ODlaTTIwNjMuNjY1LDg1MC4zMDVDMjA2My41ODQsODUwLjc5MyAyMDYyLjkzMyw4NTEuMDM3IDIwNjEuNzEyLDg1MS4wMzdMMjA2MC45OCw4NTEuMDM3QzIwNjAuOTgsODUxLjI4MSAyMDYwLjgxNyw4NTEuNjA3IDIwNjAuNDkxLDg1Mi4wMTRDMjA2MC41MzIsODUzLjE1MyAyMDYwLjY5NSw4NTMuNzIzIDIwNjAuOTgsODUzLjcyM0MyMDYwLjY1NCw4NTQuMjExIDIwNjAuNDkxLDg1NC43ODEgMjA2MC40OTEsODU1LjQzMkMyMDYwLjUzMiw4NTYuNzM0IDIwNjAuNjk1LDg1Ny4zODUgMjA2MC45OCw4NTcuMzg1TDIwNjAuNzM1LDg1Ny44NzNMMjA2MC43MzUsODU4LjYwNUMyMDYwLjczNSw4NTguNzY4IDIwNjAuODE3LDg1OC44NSAyMDYwLjk4LDg1OC44NUwyMDYwLjQ5MSw4NjAuNTU5QzIwNjAuOTgsODYxLjM3MiAyMDYxLjIyNCw4NjIuMTg2IDIwNjEuMjI0LDg2M0wyMDYxLjIyNCw4NjMuNzMyTDIwNjIuNjg5LDg2My43MzJDMjA2Mi44NTEsODYzLjczMiAyMDYyLjkzMyw4NjMuNjUxIDIwNjIuOTMzLDg2My40ODhDMjA2My40NjIsODYzLjgxNCAyMDYzLjk1LDg2My45NzcgMjA2NC4zOTgsODYzLjk3N0wyMDY0LjY0Miw4NjMuOTc3QzIwNjQuOTY3LDg2My45NzcgMjA2NS4xMyw4NjMuODE0IDIwNjUuMTMsODYzLjQ4OEMyMDY2LjYzNSw4NjMuODE0IDIwNjkuMTU4LDg2NC4wNTggMjA3Mi42OTgsODY0LjIyMUwyMDczLjY3NSw4NjMuNzMyTDIwNzUuMzg0LDg2My45NzdDMjA3Ni44NDksODYzLjg1NCAyMDc3LjU4MSw4NjMuNjkyIDIwNzcuNTgxLDg2My40ODhMMjA3OC44MDIsODY0LjIyMUMyMDc5LjIwOSw4NjQuMjIxIDIwNzkuOTQxLDg2NC4wNTggMjA4MC45OTksODYzLjczMkMyMDgxLjA0LDg2NC4wNTggMjA4MS4yMDMsODY0LjIyMSAyMDgxLjQ4Nyw4NjQuMjIxQzIwODMuNjg1LDg2My44OTUgMjA4NS4wNjgsODYzLjczMiAyMDg1LjYzOCw4NjMuNzMyQzIwODYuMjQ4LDg2NC4wNTggMjA4Ni44OTksODY0LjIyMSAyMDg3LjU5MSw4NjQuMjIxTDIwODguMzIzLDg2NC4yMjFDMjA4OC45NzQsODYzLjI0NCAyMDg5Ljk1MSw4NjIuNzU2IDIwOTEuMjUzLDg2Mi43NTZDMjA5MS4yNTMsODYyLjEwNSAyMDkxLjk4NSw4NjEuMjkxIDIwOTMuNDUsODYwLjMxNEwyMDkzLjQ1LDg1OC42MDVDMjA5My40NSw4NTguNDQzIDIwOTMuMzY5LDg1OC4zNjEgMjA5My4yMDYsODU4LjM2MUwyMDkzLjQ1LDg1Ny44NzNDMjA5My40NSw4NTQuNDU1IDIwOTIuNTU1LDg1Mi43NDYgMjA5MC43NjUsODUyLjc0NkMyMDkwLjc2NSw4NTIuMzggMjA4OS44Nyw4NTEuNjQ3IDIwODguMDc5LDg1MC41NDlMMjA4Ny41OTEsODUwLjU0OUMyMDg3LjI2NSw4NTAuNTg5IDIwODcuMTAzLDg1MC43NTIgMjA4Ny4xMDMsODUxLjAzN0MyMDg2LjU3NCw4NTAuNzEyIDIwODYuMDg1LDg1MC41NDkgMjA4NS42MzgsODUwLjU0OUwyMDgzLjkyOSw4NTEuMDM3TDIwODIuOTUyLDg1MS4wMzdDMjA4MC41OTIsODUwLjcxMiAyMDc5LjI5LDg1MC41NDkgMjA3OS4wNDYsODUwLjU0OUMyMDc4LjcyLDg1MC41NDkgMjA3OC41NTgsODUwLjYzIDIwNzguNTU4LDg1MC43OTNMMjA3Ny4zMzcsODUwLjU0OUwyMDc1LjM4NCw4NTAuNTQ5QzIwNzUuMDE4LDg1MC41NDkgMjA3NC42OTIsODUwLjYzIDIwNzQuNDA3LDg1MC43OTNDMjA3NC4xMjIsODUwLjYzIDIwNzMuNzk3LDg1MC41NDkgMjA3My40MzEsODUwLjU0OUwyMDcxLjk2Niw4NTAuNzkzQzIwNzEuMDcxLDg1MC42MyAyMDcwLjQyLDg1MC41NDkgMjA3MC4wMTMsODUwLjU0OUwyMDY3LjgxNSw4NTAuNzkzQzIwNjUuNzQsODUwLjQ2NyAyMDY0LjM1Nyw4NTAuMzA1IDIwNjMuNjY1LDg1MC4zMDVaTTIwNDYuNTc1LDg1MS4wMzdDMjA0NS42OCw4NTAuODc0IDIwNDUuMDI5LDg1MC43OTMgMjA0NC42MjIsODUwLjc5M0MyMDQxLjIwNCw4NTEuOTMyIDIwMzkuNDk1LDg1Mi43NDYgMjAzOS40OTUsODUzLjIzNEMyMDM5LjQ5NSw4NTMuNjAxIDIwMzkuMDg4LDg1NC4zMzMgMjAzOC4yNzQsODU1LjQzMkwyMDM4LjI3NCw4NTUuOTJDMjAzOC4yNzQsODU2LjI4NiAyMDM4LjM1Niw4NTYuNjEyIDIwMzguNTE5LDg1Ni44OTZMMjAzNy43ODYsODYwLjMxNEwyMDM4LjUxOSw4NjEuMjkxTDIwMzguNTE5LDg2Mi4yNjhDMjAzOC4xOTMsODYzLjQwNyAyMDM4LjAzLDg2NC4wNTggMjAzOC4wMyw4NjQuMjIxQzIwMzguMDMsODY0LjU4NyAyMDM4LjExMiw4NjQuOTEyIDIwMzguMjc0LDg2NS4xOTdMMjAzOC4wMyw4NjYuNjYyTDIwMzguMDMsODY3LjE1TDIwMzguNTE5LDg2Ny44ODNMMjAzOC41MTksODcwLjMyNEwyMDM4LjAzLDg3Mi4wMzNMMjAzOC4yNzQsODczLjI1NEwyMDM4LjAzLDg3NC40NzVDMjAzOC4wMyw4NzQuNTU2IDIwMzguMTEyLDg3NS42MTQgMjAzOC4yNzQsODc3LjY0OEMyMDM4LjI3NCw4NzcuODkzIDIwMzguMTkzLDg3OC44NjkgMjAzOC4wMyw4ODAuNTc4TDIwMzguMjc0LDg4MS4wNjZDMjAzOC4xMTIsODgxLjM1MSAyMDM4LjAzLDg4MS42NzcgMjAzOC4wMyw4ODIuMDQzTDIwMzguMDMsODgyLjc3NUMyMDM4LjM1Niw4ODMuOTE1IDIwMzguNTE5LDg4NC41NjYgMjAzOC41MTksODg0LjcyOEMyMDM4LjUxOSw4ODUuMjU3IDIwMzguMjc0LDg4NS44MjcgMjAzNy43ODYsODg2LjQzN0wyMDM3Ljc4Niw4ODYuOTI2QzIwMzguMTEyLDg4OC41MTMgMjAzOC4yNzQsODg5LjQwOCAyMDM4LjI3NCw4ODkuNjExTDIwMzcuNzg2LDg5MC4zNDRMMjAzNy43ODYsODkxLjA3NkMyMDM3Ljc4Niw4OTEuNDQyIDIwMzcuODY4LDg5MS43NjggMjAzOC4wMyw4OTIuMDUzQzIwMzcuODY4LDg5Mi4zMzggMjAzNy43ODYsODkyLjY2MyAyMDM3Ljc4Niw4OTMuMDI5QzIwMzguMjc0LDg5Ni4wODEgMjAzOC41MTksODk4LjExNiAyMDM4LjUxOSw4OTkuMTMzQzIwMzguMDMsODk5LjkwNiAyMDM3Ljc4Niw5MDAuOTY0IDIwMzcuNzg2LDkwMi4zMDdDMjAzOC4xMTIsOTAyLjM0NyAyMDM4LjI3NCw5MDIuNTEgMjAzOC4yNzQsOTAyLjc5NUwyMDM4LjI3NCw5MDMuMDM5TDIwMzcuNzg2LDkwMy43NzFDMjAzNy43ODYsOTA0LjMgMjAzOC4wMyw5MDQuODcgMjAzOC41MTksOTA1LjQ4TDIwMzguNTE5LDkwNS45NjlDMjAzOC4xOTMsOTA3LjEwOCAyMDM4LjAzLDkwNy43NTkgMjAzOC4wMyw5MDcuOTIyTDIwMzguMDMsOTA4Ljg5OEMyMDM4LjAzLDkwOS4zNDYgMjAzOC4xOTMsOTA5LjgzNCAyMDM4LjUxOSw5MTAuMzYzQzIwMzguNTE5LDkxMC43NyAyMDM4LjQzNyw5MTEuNDIxIDIwMzguMjc0LDkxMi4zMTZDMjAzOC40MzcsOTE0LjU1NCAyMDM4LjUxOSw5MTUuOTM4IDIwMzguNTE5LDkxNi40NjdDMjAzOC4zNTYsOTE4Ljc0NSAyMDM4LjI3NCw5MjAuMjEgMjAzOC4yNzQsOTIwLjg2MUMyMDQwLjM1LDkyNC4yNzkgMjA0NC41ODEsOTI1Ljk4OCAyMDUwLjk3LDkyNS45ODhDMjA1MS4wNTEsOTI1Ljk4OCAyMDUxLjM3Nyw5MjUuOTA3IDIwNTEuOTQ2LDkyNS43NDRDMjA1Mi41OTcsOTI1LjkwNyAyMDUzLjI0OCw5MjUuOTg4IDIwNTMuODk5LDkyNS45ODhDMjA1NC4yMjUsOTI1LjQ1OSAyMDU0LjM4OCw5MjUuMDUyIDIwNTQuMzg4LDkyNC43NjhMMjA1NC4xNDQsOTIzLjA1OUwyMDU0LjM4OCw5MjEuMzVDMjA1NC4yMjUsOTE5LjgwMyAyMDU0LjE0NCw5MTguMjU3IDIwNTQuMTQ0LDkxNi43MTFMMjA1NC4xNDQsOTE2LjQ2N0MyMDU0LjE0NCw5MTYuMzA0IDIwNTQuMDYyLDkxNi4yMjMgMjA1My44OTksOTE2LjIyM0MyMDU0LjIyNSw5MTUuNjk0IDIwNTQuMzg4LDkxNS4yODcgMjA1NC4zODgsOTE1LjAwMkMyMDU0LjA2Miw5MTQuNDczIDIwNTMuODk5LDkxMy45ODUgMjA1My44OTksOTEzLjUzN0wyMDUzLjg5OSw5MTMuMjkzQzIwNTMuODk5LDkxMi42MDEgMjA1My45ODEsOTExLjcwNiAyMDU0LjE0NCw5MTAuNjA3TDIwNTMuODk5LDkxMC4xMTlMMjA1NC4xNDQsOTA5LjYzMUMyMDUzLjk4MSw5MDcuOTIyIDIwNTMuODk5LDkwNi41MzggMjA1My44OTksOTA1LjQ4TDIwNTQuMTQ0LDkwMy43NzFDMjA1My45ODEsOTAzLjQ0NiAyMDUzLjg5OSw5MDMuMjAyIDIwNTMuODk5LDkwMy4wMzlMMjA1NC4xNDQsOTAxLjgxOEwyMDUzLjg5OSw5MDAuODQyQzIwNTMuODk5LDkwMC41NTcgMjA1NC4wNjIsODk5LjkwNiAyMDU0LjM4OCw4OTguODg5QzIwNTQuMDYyLDg5OC4yNzggMjA1My44OTksODk3LjU0NiAyMDUzLjg5OSw4OTYuNjkxQzIwNTQuMjI1LDg5NS42MzMgMjA1NC4zODgsODk0LjkwMSAyMDU0LjM4OCw4OTQuNDk0TDIwNTQuMzg4LDg5NC4yNUMyMDU0LjM4OCw4OTMuNDM2IDIwNTQuMjI1LDg5My4wMjkgMjA1My44OTksODkzLjAyOUMyMDU0LjIyNSw4OTIuNSAyMDU0LjM4OCw4OTIuMDEyIDIwNTQuMzg4LDg5MS41NjRMMjA1NC4zODgsODkwLjU4OEMyMDU0LjM4OCw4OTAuMDE4IDIwNTQuMzA2LDg4OS4yODYgMjA1NC4xNDQsODg4LjM5MUMyMDU0LjMwNiw4ODguMTQ2IDIwNTQuMzg4LDg4Ny42NTggMjA1NC4zODgsODg2LjkyNkwyMDU0LjE0NCw4ODYuOTI2TDIwNTQuMzg4LDg4Ni40MzdMMjA1NC4zODgsODg2LjE5M0MyMDU0LjM4OCw4ODUuMDU0IDIwNTQuMjI1LDg4NC40ODQgMjA1My44OTksODg0LjQ4NEMyMDU0LjIyNSw4ODMuNjcxIDIwNTQuNDY5LDg4My4yNjQgMjA1NC42MzIsODgzLjI2NEwyMDUzLjg5OSw4NzkuNjAyQzIwNTQuMDYyLDg3OC4yMTggMjA1NC4xNDQsODc3LjE2IDIwNTQuMTQ0LDg3Ni40MjhMMjA1My44OTksODc2LjQyOEMyMDU0LjIyNSw4NzUuNTczIDIwNTQuMzg4LDg3NC45MjIgMjA1NC4zODgsODc0LjQ3NUMyMDU0LjIyNSw4NzMuOTg2IDIwNTQuMDYyLDg3My43NDIgMjA1My44OTksODczLjc0MkwyMDU0LjM4OCw4NzIuNzY2QzIwNTQuMjY2LDg3MC45NzUgMjA1NC4xMDMsODcwLjA4IDIwNTMuODk5LDg3MC4wOEwyMDU0LjM4OCw4NjYuNDE4TDIwNTMuODk5LDg2NS4xOTdDMjA1NC4wNjIsODYzLjQwNyAyMDU0LjE0NCw4NjEuODYxIDIwNTQuMTQ0LDg2MC41NTlMMjA1NC4xNDQsODU4LjYwNUMyMDU0LjE0NCw4NTguMDM2IDIwNTQuMjI1LDg1Ny4zMDMgMjA1NC4zODgsODU2LjQwOEMyMDU0LjI2Niw4NTUuNzU3IDIwNTQuMTAzLDg1NS40MzIgMjA1My44OTksODU1LjQzMkwyMDU0LjM4OCw4NTQuNDU1QzIwNTQuMDYyLDg1My45MjYgMjA1My44OTksODUzLjQzOCAyMDUzLjg5OSw4NTIuOTlMMjA1NC4xNDQsODUxLjI4MUMyMDUzLjg1OSw4NTEuMTE4IDIwNTIuNzE5LDg1MC44NzQgMjA1MC43MjYsODUwLjU0OUwyMDQ2LjU3NSw4NTEuMDM3Wk0yMDYxLjIyNCw4ODEuMzExQzIwNjAuNzM1LDg4My41MDggMjA2MC40OTEsODg0LjY0NyAyMDYwLjQ5MSw4ODQuNzI4TDIwNjAuNzM1LDg4NC43MjhMMjA2MC40OTEsODg1LjIxN0wyMDYwLjQ5MSw4ODUuNzA1QzIwNjAuNTMyLDg4Ni42NDEgMjA2MC43NzYsODg3LjUzNiAyMDYxLjIyNCw4ODguMzkxQzIwNjAuODk4LDg4OS4wNDIgMjA2MC43MzUsODg5LjkzNyAyMDYwLjczNSw4OTEuMDc2TDIwNjAuNzM1LDg5My4wMjlDMjA2MC43MzUsODkzLjE5MiAyMDYwLjgxNyw4OTMuMjczIDIwNjAuOTgsODkzLjI3M0wyMDYwLjczNSw4OTMuNzYyTDIwNjAuNzM1LDg5NC43MzhMMjA2Mi45MzMsODk0LjczOEMyMDY0LjA3Miw4OTQuNDEzIDIwNjQuNzIzLDg5NC4yNSAyMDY0Ljg4Niw4OTQuMjVMMjA2Ny44MTUsODk0LjI1QzIwNjguMTQxLDg5NC4yOTEgMjA2OC4zMDQsODk0LjQ1MyAyMDY4LjMwNCw4OTQuNzM4QzIwNzAuMjE2LDg5NC41NzUgMjA3MS42LDg5NC40OTQgMjA3Mi40NTQsODk0LjQ5NEwyMDcyLjY5OCw4OTQuNDk0QzIwNzMuNTEyLDg5NC40OTQgMjA3NC43MzMsODk0LjU3NSAyMDc2LjM2LDg5NC43MzhMMjA3Ni4zNiw4OTQuNDk0TDIwNzYuODQ5LDg5NC43MzhMMjA3Ny4zMzcsODk0LjczOEMyMDc4LjE1MSw4OTQuNzM4IDIwNzkuMzcxLDg5NC44MiAyMDgwLjk5OSw4OTQuOTgyQzIwODEuMzI1LDg5NC4wODcgMjA4Mi43MDgsODkzLjUxOCAyMDg1LjE0OSw4OTMuMjczQzIwODUuNzE5LDg5Mi42NjMgMjA4Ni4zNyw4OTEuMDM1IDIwODcuMTAzLDg4OC4zOTFDMjA4Ni40MTEsODg0LjgxIDIwODUuMTA5LDg4My4wMiAyMDgzLjE5Niw4ODMuMDJDMjA4Mi43MDgsODgyLjM2OCAyMDgxLjg5NCw4ODEuNzk5IDIwODAuNzU1LDg4MS4zMTFMMjA3OS41MzQsODgxLjMxMUMyMDc5LjM3MSw4ODEuMzExIDIwNzkuMjksODgxLjM5MiAyMDc5LjI5LDg4MS41NTVMMjA3OC44MDIsODgxLjMxMUwyMDc4LjMxNCw4ODEuMzExQzIwNzcuMjE1LDg4MS40NzMgMjA3Ni42NDUsODgxLjcxNyAyMDc2LjYwNSw4ODIuMDQzTDIwNzMuMTg3LDg4MS4zMTFMMjA3MC43NDUsODgyLjA0M0MyMDcwLjIxNiw4ODEuNzE3IDIwNjkuNzI4LDg4MS41NTUgMjA2OS4yOCw4ODEuNTU1QzIwNjguMTQxLDg4MS41NTUgMjA2Ny41NzEsODgxLjcxNyAyMDY3LjU3MSw4ODIuMDQzQzIwNjcuMDQyLDg4MS43MTcgMjA2Ni41NTQsODgxLjU1NSAyMDY2LjEwNiw4ODEuNTU1TDIwNjQuODg2LDg4MS41NTVDMjA2NC41Miw4ODEuNTU1IDIwNjQuMTk0LDg4MS42MzYgMjA2My45MDksODgxLjc5OUMyMDYzLjM4LDg4MS40NzMgMjA2Mi44OTIsODgxLjMxMSAyMDYyLjQ0NCw4ODEuMzExTDIwNjEuMjI0LDg4MS4zMTFaTTIwNzQuMTYzLDkxMi44MDVDMjA3Mi4zNzMsOTEyLjQ3OSAyMDcwLjgyNyw5MTIuMzE2IDIwNjkuNTI0LDkxMi4zMTZDMjA2OS41MjQsOTEyLjU2MSAyMDY5LjI4LDkxMi44MDUgMjA2OC43OTIsOTEzLjA0OUMyMDY4LjI2Myw5MTIuNzIzIDIwNjcuODU2LDkxMi41NjEgMjA2Ny41NzEsOTEyLjU2MUwyMDY1Ljg2Miw5MTIuODA1QzIwNjUuMzMzLDkxMi40NzkgMjA2NC44NDUsOTEyLjMxNiAyMDY0LjM5OCw5MTIuMzE2QzIwNjMuMzgsOTEyLjY0MiAyMDYyLjcyOSw5MTIuODA1IDIwNjIuNDQ0LDkxMi44MDVMMjA2MC45OCw5MTIuODA1QzIwNjAuODE3LDkxMy4wODkgMjA2MC43MzUsOTEzLjQxNSAyMDYwLjczNSw5MTMuNzgxTDIwNjAuNzM1LDkxNC4yNzRDMjA2MC43MzUsOTE0LjQzOSAyMDYwLjgxNyw5MTQuNTIxIDIwNjAuOTgsOTE0LjUyMUwyMDYwLjczNSw5MTUuMDE0QzIwNjAuODE3LDkxNi44MjMgMjA2MC45OCw5MTcuNzI4IDIwNjEuMjI0LDkxNy43MjhMMjA2MC45OCw5MTguMjIyTDIwNjAuOTgsOTE5LjQ1NUMyMDYwLjk4LDkxOS42MTkgMjA2MS4wNjEsOTE5LjcwMiAyMDYxLjIyNCw5MTkuNzAyQzIwNjAuODk4LDkyMC4yMzYgMjA2MC43MzUsOTIwLjY0NyAyMDYwLjczNSw5MjAuOTM1QzIwNjEuMDYxLDkyMS40NjkgMjA2MS4yMjQsOTIxLjk2MyAyMDYxLjIyNCw5MjIuNDE1QzIwNjAuNzM1LDkyMy42MDcgMjA2MC40OTEsOTI0LjI2NSAyMDYwLjQ5MSw5MjQuMzg4QzIwNjAuNDkxLDkyNS4yNTEgMjA2MS41NDksOTI1LjY4MyAyMDYzLjY2NSw5MjUuNjgzQzIwNjMuNjY1LDkyNS44NDYgMjA2My43NDYsOTI1LjkyNyAyMDYzLjkwOSw5MjUuOTI3QzIwNjQuMDcyLDkyNS45MjcgMjA2NC43MjMsOTI1Ljc4NSAyMDY1Ljg2Miw5MjUuNUwyMDY5LjAzNiw5MjUuNUMyMDcwLjIxNiw5MjUuODI1IDIwNzAuODY3LDkyNS45ODggMjA3MC45ODksOTI1Ljk4OEMyMDcxLjM5Niw5MjUuOTg4IDIwNzIuMTI5LDkyNS44MjUgMjA3My4xODcsOTI1LjVDMjA3My43MTYsOTI1LjgyNSAyMDc0LjIwNCw5MjUuOTg4IDIwNzQuNjUxLDkyNS45ODhMMjA3Ni42MDUsOTI1Ljk4OEMyMDc2Ljg4OSw5MjUuOTg4IDIwNzcuNzAzLDkyNS42NjMgMjA3OS4wNDYsOTI1LjAxMkMyMDgwLjIyNiw5MjUuMzM3IDIwODEuODU0LDkyNS41ODEgMjA4My45MjksOTI1Ljc0NEMyMDg5LjYyNSw5MjQuODA4IDIwOTIuNDc0LDkyMy41MDYgMjA5Mi40NzQsOTIxLjgzOEMyMDkyLjcxOCw5MjEuODM4IDIwOTMuMTI1LDkyMS4zNSAyMDkzLjY5NCw5MjAuMzczTDIwOTMuNjk0LDkxOS4xNTJDMjA5My42OTQsOTE4Ljk5IDIwOTMuNjEzLDkxOC45MDggMjA5My40NSw5MTguOTA4TDIwOTMuNjk0LDkxOC40MkwyMDkzLjY5NCw5MTcuNDQzQzIwOTMuMDAzLDkxNi44NzQgMjA5Mi4xODksOTE1LjczNCAyMDkxLjI1Myw5MTQuMDI1QzIwOTAuMDczLDkxMy4zNzQgMjA4OC41MjcsOTEyLjg4NiAyMDg2LjYxNCw5MTIuNTYxQzIwODYuNDUyLDkxMi41NjEgMjA4Ni4yMDcsOTEyLjY0MiAyMDg1Ljg4Miw5MTIuODA1QzIwODUuNTk3LDkxMi42NDIgMjA4NS4yNzIsOTEyLjU2MSAyMDg0LjkwNSw5MTIuNTYxTDIwODMuMTk2LDkxMi44MDVDMjA4Mi41ODYsOTEyLjQ3OSAyMDgxLjkzNSw5MTIuMzE2IDIwODEuMjQzLDkxMi4zMTZMMjA4MC45OTksOTEyLjMxNkMyMDgwLjY3NCw5MTIuMzY3IDIwODAuNTExLDkxMi41NSAyMDgwLjUxMSw5MTIuODY2TDIwNzkuMjksOTEyLjYyMkMyMDc4LjQ3Niw5MTIuNjIyIDIwNzguMDY5LDkxMi43NjQgMjA3OC4wNjksOTEzLjA0OUMyMDc2Ljc2Nyw5MTIuMzk4IDIwNzUuODcyLDkxMi4wNzIgMjA3NS4zODQsOTEyLjA3MkwyMDc0Ljg5Niw5MTIuMDcyQzIwNzQuNjUxLDkxMi4wNzIgMjA3NC40MDcsOTEyLjMxNiAyMDc0LjE2Myw5MTIuODA1WiIgc3R5bGU9ImZpbGw6cmdiKDEyOCwxMjgsMTI4KTtmaWxsLXJ1bGU6bm9uemVybzsiLz4KICAgICAgICAgICAgPHBhdGggZD0iTTIxMDQuODAzLDg0NC42ODlDMjEwNS41NzYsODQ1LjAxNSAyMTA2LjU1Miw4NDUuMTc4IDIxMDcuNzMyLDg0NS4xNzhDMjEwNy45MzYsODQ1LjE3OCAyMTA4Ljc1LDg0NS4wOTYgMjExMC4xNzQsODQ0LjkzNEMyMTEwLjgyNSw4NDUuMDU2IDIxMTEuMTUsODQ1LjIxOCAyMTExLjE1LDg0NS40MjJDMjExMi4yOSw4NDUuMjU5IDIxMTMuMDIyLDg0NS4wOTYgMjExMy4zNDgsODQ0LjkzNEwyMTE1LjA1Nyw4NDUuMTc4QzIxMTUuNDY0LDg0NS4xNzggMjExNi4xMTUsODQ1LjA5NiAyMTE3LjAxLDg0NC45MzRDMjExNy44NjQsODQ1LjA5NiAyMTE4LjY3OCw4NDUuMTc4IDIxMTkuNDUxLDg0NS4xNzhDMjEyMC43NTMsODQ1LjE3OCAyMTIxLjQwNCw4NDUuMDE1IDIxMjEuNDA0LDg0NC42ODlDMjEyMi4wMTUsODQ1LjAxNSAyMTIyLjc0Nyw4NDUuMTc4IDIxMjMuNjAyLDg0NS4xNzhMMjEyNC4wOSw4NDQuOTM0TDIxMjQuNTc4LDg0NS4xNzhDMjEyNS4yMjksODQ1LjA1NiAyMTI1LjU1NSw4NDQuODkzIDIxMjUuNTU1LDg0NC42ODlMMjEyNi43NzUsODQ0LjkzNEwyMTI3Ljc1Miw4NDQuOTM0QzIxMjguNTY2LDg0NC45MzQgMjEyOS43ODcsODQ1LjAxNSAyMTMxLjQxNCw4NDUuMTc4TDIxMzEuNDE0LDg0NC45MzRMMjEzMS45MDIsODQ1LjE3OEMyMTMyLjcxNiw4NDUuMTc4IDIxMzMuMTIzLDg0NS4wMTUgMjEzMy4xMjMsODQ0LjY4OUMyMTM0LjEsODQ1LjAxNSAyMTM1LjMyLDg0NS4xNzggMjEzNi43ODUsODQ1LjE3OEMyMTM3LjI3Myw4NDUuMDE1IDIxMzcuNTE4LDg0NC44NTIgMjEzNy41MTgsODQ0LjY4OUMyMTM4LjA0Nyw4NDUuMDE1IDIxMzguNTM1LDg0NS4xNzggMjEzOC45ODIsODQ1LjE3OEwyMTM5LjIyNyw4NDUuMTc4TDIxNDAuNjkxLDg0NC45MzRDMjE0MC45NzYsODQ1LjA5NiAyMTQxLjM4Myw4NDUuMTc4IDIxNDEuOTEyLDg0NS4xNzhMMjE0Mi44ODksODQ0LjY4OUMyMTQ0LjI3Miw4NDQuODUyIDIxNDUuNDEyLDg0NC45MzQgMjE0Ni4zMDcsODQ0LjkzNEMyMTQ2LjQ2OSw4NDQuOTM0IDIxNDYuNTUxLDg0NC44NTIgMjE0Ni41NTEsODQ0LjY4OUMyMTQ3LjIwMiw4NDUuMDE1IDIxNDguMDk3LDg0NS4xNzggMjE0OS4yMzYsODQ1LjE3OEwyMTUwLjIxMyw4NDUuMTc4QzIxNTAuMzc2LDg0NS4xNzggMjE1MC40NTcsODQ1LjA5NiAyMTUwLjQ1Nyw4NDQuOTM0TDIxNTAuOTQ1LDg0NS4xNzhMMjE1My4xNDMsODQ1LjE3OEMyMTUzLjk1Niw4NDUuMTc4IDIxNTQuMzYzLDg0NS4wMTUgMjE1NC4zNjMsODQ0LjY4OUwyMTU1LjM0LDg0NS4xNzhDMjE1Ni42NDIsODQ1LjA1NiAyMTU3LjI5Myw4NDQuODkzIDIxNTcuMjkzLDg0NC42ODlDMjE1OC4wMjUsODQ1LjAxNSAyMTU4LjgzOSw4NDUuMTc4IDIxNTkuNzM0LDg0NS4xNzhMMjE1OS43MzQsODQ0LjkzNEwyMTYwLjIyMyw4NDUuMTc4TDIxNjAuOTU1LDg0NS4xNzhDMjE2MS4xMTgsODQ1LjE3OCAyMTYxLjE5OSw4NDUuMDk2IDIxNjEuMTk5LDg0NC45MzRMMjE2MS42ODgsODQ1LjE3OEwyMTYyLjkwOCw4NDUuMTc4QzIxNjMuNzIyLDg0NS4xNzggMjE2NC4xMjksODQ1LjAxNSAyMTY0LjEyOSw4NDQuNjg5QzIxNjQuNjU4LDg0NS4wMTUgMjE2NS4xNDYsODQ1LjE3OCAyMTY1LjU5NCw4NDUuMTc4TDIxNjYuMzI2LDg0NS4xNzhDMjE2Ny4xNCw4NDUuMTc4IDIxNjcuNTQ3LDg0NS4wMTUgMjE2Ny41NDcsODQ0LjY4OUMyMTY5LjY2Myw4NDUuMDU2IDIxNzAuNzIxLDg0NS4zIDIxNzAuNzIxLDg0NS40MjJDMjE3MS41MzUsODQ1LjA5NiAyMTcxLjk0MSw4NDQuODUyIDIxNzEuOTQxLDg0NC42ODlMMjE3Mi40Myw4NDQuOTM0TDIxNzMuMTYyLDg0NC45MzRDMjE3My4zMjUsODQ0LjkzNCAyMTczLjQwNiw4NDQuODUyIDIxNzMuNDA2LDg0NC42ODlDMjE3My44MTMsODQ0LjY4OSAyMTc0LjQ2NCw4NDUuMzQgMjE3NS4zNTksODQ2LjY0M0MyMTc1LjAzNCw4NDcuMTcyIDIxNzQuODcxLDg0Ny41NzggMjE3NC44NzEsODQ3Ljg2M0MyMTc1LjAzNCw4NDguMzUyIDIxNzUuMTk3LDg0OC41OTYgMjE3NS4zNTksODQ4LjU5NkMyMTc0Ljg3MSw4NDkuNDA5IDIxNzQuNjI3LDg1MC4wNjEgMjE3NC42MjcsODUwLjU0OUMyMTc0LjY2OCw4NTEuMiAyMTc0LjgzLDg1MS41MjUgMjE3NS4xMTUsODUxLjUyNUMyMTc0Ljc5LDg1Mi4wNTQgMjE3NC42MjcsODUyLjU0MyAyMTc0LjYyNyw4NTIuOTlDMjE3NC42MjcsODUzLjgwNCAyMTc0Ljc5LDg1NC4yMTEgMjE3NS4xMTUsODU0LjIxMUMyMTc0Ljc5LDg1NC42OTkgMjE3NC42MjcsODU1LjI2OSAyMTc0LjYyNyw4NTUuOTJDMjE3NC42NjgsODU3LjIyMiAyMTc0LjgzLDg1Ny44NzMgMjE3NS4xMTUsODU3Ljg3M0wyMTc0Ljg3MSw4NTguMzYxTDIxNzQuODcxLDg1OS4wOTRDMjE3NC44NzEsODU5LjI1NiAyMTc0Ljk1Myw4NTkuMzM4IDIxNzUuMTE1LDg1OS4zMzhMMjE3NC42MjcsODYxLjA0N0MyMTc1LjExNSw4NjEuODYxIDIxNzUuMzU5LDg2Mi42NzQgMjE3NS4zNTksODYzLjQ4OEMyMTc1LjM1OSw4NjMuOTc3IDIxNzUuMTE1LDg2NS4xMTYgMjE3NC42MjcsODY2LjkwNkwyMTc0LjYyNyw4NjcuMTVDMjE3NC42MjcsODY3LjMxMyAyMTc0LjcwOCw4NjcuMzk1IDIxNzQuODcxLDg2Ny4zOTVDMjE3NC43MDgsODY3LjcyIDIxNzQuNjI3LDg2Ny45NjQgMjE3NC42MjcsODY4LjEyN0MyMTc0Ljk5Myw4NjkuOTE3IDIxNzUuMjM3LDg3MC44MTIgMjE3NS4zNTksODcwLjgxMkwyMTc0LjYyNyw4NzIuMDMzQzIxNzQuODcxLDg3My45ODYgMjE3NS4xMTUsODc0Ljk2MyAyMTc1LjM1OSw4NzQuOTYzQzIxNzUuMDM0LDg3NS43NzcgMjE3NC44NzEsODc2LjQyOCAyMTc0Ljg3MSw4NzYuOTE2QzIxNzQuODcxLDg3Ni45OTcgMjE3NS4wMzQsODc3Ljg5MyAyMTc1LjM1OSw4NzkuNjAyQzIxNzUuMDM0LDg4MC4xMzEgMjE3NC44NzEsODgwLjUzNyAyMTc0Ljg3MSw4ODAuODIyQzIxNzUuMTk3LDg4MS4zNTEgMjE3NS4zNTksODgxLjgzOSAyMTc1LjM1OSw4ODIuMjg3QzIxNzQuODcxLDg4My44MzMgMjE3NC42MjcsODg0LjgxIDIxNzQuNjI3LDg4NS4yMTdMMjE3NC44NzEsODg1LjIxN0wyMTc0LjYyNyw4ODUuNzA1TDIxNzQuNjI3LDg4Ni4xOTNDMjE3NC42NjgsODg3LjEyOSAyMTc0LjkxMiw4ODguMDI0IDIxNzUuMzU5LDg4OC44NzlDMjE3NS4wMzQsODg5LjUzIDIxNzQuODcxLDg5MC40MjUgMjE3NC44NzEsODkxLjU2NEwyMTc0Ljg3MSw4OTMuNTE4QzIxNzQuODcxLDg5My42OCAyMTc0Ljk1Myw4OTMuNzYyIDIxNzUuMTE1LDg5My43NjJMMjE3NC44NzEsODk0LjI1TDIxNzQuODcxLDg5NC40OTRDMjE3NC45MTIsODk1LjMwOCAyMTc1LjA3NSw4OTUuNzE1IDIxNzUuMzU5LDg5NS43MTVMMjE3NS4xMTUsODk2LjIwM0wyMTc1LjExNSw4OTcuOTEyQzIxNzUuMTE1LDg5OC4wNzUgMjE3NS4xOTcsODk4LjE1NiAyMTc1LjM1OSw4OTguMTU2TDIxNzQuODcxLDg5OS4xMzNMMjE3NS4xMTUsOTAwLjM1M0MyMTc0Ljc5LDkwMi43OTUgMjE3NC42MjcsOTA0LjU4NSAyMTc0LjYyNyw5MDUuNzI1TDIxNzQuODcxLDkwNS43MjVMMjE3NC42MjcsOTA2LjIxM0MyMTc0Ljc0OSw5MDYuODY0IDIxNzQuOTEyLDkwNy4xODkgMjE3NS4xMTUsOTA3LjE4OUMyMTc0Ljc5LDkwNy43MTggMjE3NC42MjcsOTA4LjIwNyAyMTc0LjYyNyw5MDguNjU0QzIxNzQuOTUzLDkwOS40NjggMjE3NS4xOTcsOTA5Ljg3NSAyMTc1LjM1OSw5MDkuODc1QzIxNzUuMDM0LDkxMC40MDQgMjE3NC44NzEsOTEwLjg5MiAyMTc0Ljg3MSw5MTEuMzRMMjE3NC44NzEsOTEyLjgwNUMyMTc0Ljg3MSw5MTIuOTY3IDIxNzQuOTUzLDkxMy4wNDkgMjE3NS4xMTUsOTEzLjA0OUwyMTc0Ljg3MSw5MTMuNTM3TDIxNzQuODcxLDkxNC43NThDMjE3NC44NzEsOTE0LjkyMSAyMTc0Ljk1Myw5MTUuMDAyIDIxNzUuMTE1LDkxNS4wMDJMMjE3NC44NzEsOTE1LjQ5QzIxNzQuOTUzLDkxNy4yODEgMjE3NS4xMTUsOTE4LjE3NiAyMTc1LjM1OSw5MTguMTc2TDIxNzUuMTE1LDkxOC42NjRMMjE3NS4xMTUsOTE5Ljg4NUMyMTc1LjExNSw5MjAuMDQ4IDIxNzUuMTk3LDkyMC4xMjkgMjE3NS4zNTksOTIwLjEyOUMyMTc1LjAzNCw5MjAuNjU4IDIxNzQuODcxLDkyMS4wNjUgMjE3NC44NzEsOTIxLjM1QzIxNzUuMTk3LDkyMS44NzkgMjE3NS4zNTksOTIyLjM2NyAyMTc1LjM1OSw5MjIuODE0QzIxNzUuMzU5LDkyMy4xNCAyMTc1LjExNSw5MjMuNzEgMjE3NC42MjcsOTI0LjUyM0MyMTc0LjgzLDkyNS42NjMgMjE3NS4wNzUsOTI2LjIzMiAyMTc1LjM1OSw5MjYuMjMyTDIxNzQuNjI3LDkyOC40M0MyMTc0Ljc0OSw5MjkuMDgxIDIxNzQuOTEyLDkyOS40MDYgMjE3NS4xMTUsOTI5LjQwNkMyMTc1LjExNSw5MzAuMTc5IDIxNzQuMTM5LDkzMC44MyAyMTcyLjE4Niw5MzEuMzU5TDIxNjguNzY4LDkzMC42MjdDMjE2Ny40NjYsOTMwLjc5IDIxNjYuODE1LDkzMS4wMzQgMjE2Ni44MTUsOTMxLjM1OUMyMTY2LjI4Niw5MzEuMDM0IDIxNjUuNzk3LDkzMC44NzEgMjE2NS4zNSw5MzAuODcxQzIxNjUuMTg3LDkzMC44NzEgMjE2NS4xMDYsOTMwLjk1MiAyMTY1LjEwNiw5MzEuMTE1TDIxNjQuMTI5LDkzMC42MjdDMjE2My4xNTIsOTMwLjc0OSAyMTYyLjY2NCw5MzAuOTEyIDIxNjIuNjY0LDkzMS4xMTVMMjE2Mi4xNzYsOTMwLjg3MUwyMTYxLjkzMiw5MzAuODcxQzIxNjEuMTE4LDkzMC45MTIgMjE2MC43MTEsOTMxLjA3NSAyMTYwLjcxMSw5MzEuMzU5QzIxNjAuMTgyLDkzMS4wMzQgMjE1OS42OTQsOTMwLjg3MSAyMTU5LjI0Niw5MzAuODcxQzIxNTkuMDgzLDkzMC44NzEgMjE1OS4wMDIsOTMwLjk1MiAyMTU5LjAwMiw5MzEuMTE1QzIxNTguMTg4LDkzMC43OSAyMTU3LjUzNyw5MzAuNjI3IDIxNTcuMDQ5LDkzMC42MjdMMjE1Ni4wNzIsOTMxLjExNUwyMTUzLjg3NSw5MzAuODcxTDIxNTIuNjU0LDkzMS4xMTVMMjE1MS4xOSw5MzAuODcxQzIxNTAuNzAxLDkzMS4wMzQgMjE1MC40NTcsOTMxLjE5NyAyMTUwLjQ1Nyw5MzEuMzU5TDIxNDkuOTY5LDkzMS4xMTVMMjE0Ny43NzIsOTMxLjExNUMyMTQ3LjYwOSw5MzEuMTE1IDIxNDcuNTI3LDkzMS4xOTcgMjE0Ny41MjcsOTMxLjM1OUMyMTQ2Ljk5OCw5MzEuMDM0IDIxNDYuNTEsOTMwLjg3MSAyMTQ2LjA2Myw5MzAuODcxTDIxNDUuODE4LDkzMC44NzFDMjE0NS42NTYsOTMwLjg3MSAyMTQ1LjU3NCw5MzAuOTUyIDIxNDUuNTc0LDkzMS4xMTVMMjE0NS4wODYsOTMwLjg3MUMyMTQ0LjU1Nyw5MzAuODcxIDIxNDQuMTUsOTMwLjk1MiAyMTQzLjg2NSw5MzEuMTE1TDIxNDIuNCw5MzAuODcxTDIxNDAuOTM2LDkzMC44NzFDMjE0MC41NjksOTMwLjg3MSAyMTQwLjI0NCw5MzAuOTUyIDIxMzkuOTU5LDkzMS4xMTVDMjEzOS42NzQsOTMwLjk1MiAyMTM5LjM0OSw5MzAuODcxIDIxMzguOTgyLDkzMC44NzFMMjEzNy43NjIsOTMwLjg3MUMyMTM3LjU5OSw5MzAuODcxIDIxMzcuNTE4LDkzMC45NTIgMjEzNy41MTgsOTMxLjExNUMyMTM3LjE5Miw5MzAuOTUyIDIxMzYuOTQ4LDkzMC44NzEgMjEzNi43ODUsOTMwLjg3MUMyMTM1Ljg5LDkzMC44NzEgMjEzNC43NTEsOTMwLjc5IDIxMzMuMzY3LDkzMC42MjdDMjEzMS40MTQsOTMwLjc5IDIxMzAuNDM4LDkzMS4wMzQgMjEzMC40MzgsOTMxLjM1OUMyMTI5LjkwOSw5MzEuMDM0IDIxMjkuNDIsOTMwLjg3MSAyMTI4Ljk3Myw5MzAuODcxTDIxMjYuNzc1LDkzMC44NzFDMjEyNi42MTMsOTMwLjg3MSAyMTI2LjUzMSw5MzAuOTUyIDIxMjYuNTMxLDkzMS4xMTVDMjEyNi4yMDYsOTMwLjk1MiAyMTI1LjQ3Myw5MzAuNzkgMjEyNC4zMzQsOTMwLjYyN0MyMTIyLjkxLDkzMC43OSAyMTIxLjY4OSw5MzAuODcxIDIxMjAuNjcyLDkzMC44NzFMMjExOS45NCw5MzAuODcxQzIxMTkuNzc3LDkzMC44NzEgMjExOS42OTUsOTMwLjk1MiAyMTE5LjY5NSw5MzEuMTE1QzIxMTkuNDExLDkzMC45NTIgMjExOC40MzQsOTMwLjc5IDIxMTYuNzY2LDkzMC42MjdDMjExNS43ODksOTMwLjg3MSAyMTE1LjMwMSw5MzEuMTE1IDIxMTUuMzAxLDkzMS4zNTlMMjExMy41OTIsOTMxLjExNUwyMTExLjE1LDkzMS4xMTVMMjExMC42NjIsOTMxLjM1OUMyMTEwLjY2Miw5MzEuMjM3IDIxMTAuNDE4LDkzMC45OTMgMjEwOS45Myw5MzAuNjI3QzIxMDkuNTIzLDkzMC44NzEgMjEwOC42MjgsOTMxLjExNSAyMTA3LjI0NCw5MzEuMzU5TDIxMDYuMDIzLDkzMC42MjdMMjEwNS43NzksOTMwLjYyN0MyMTA1LjEyOCw5MzAuOTUyIDIxMDQuODAzLDkzMS4xOTcgMjEwNC44MDMsOTMxLjM1OUMyMTA0LjI3NCw5MzEuMDM0IDIxMDMuNzg2LDkzMC44NzEgMjEwMy4zMzgsOTMwLjg3MUwyMTAzLjMzOCw5MzEuMTE1TDIxMDIuODUsOTMwLjg3MUwyMTAyLjExNyw5MzAuODcxTDIxMDEuNjI5LDkzMS4xMTVDMjEwMS4xNDEsOTMwLjM4MyAyMTAwLjg5Nyw5MjkuODEzIDIxMDAuODk3LDkyOS40MDZDMjEwMS4wNTksOTI3LjM3MiAyMTAxLjE0MSw5MjYuMTUxIDIxMDEuMTQxLDkyNS43NDRDMjEwMS4xNDEsOTI0LjkzIDIxMDAuOTc4LDkyNC41MjMgMjEwMC42NTIsOTI0LjUyM0MyMTAwLjk3OCw5MjMuODcyIDIxMDEuMTQxLDkyMy4zMDMgMjEwMS4xNDEsOTIyLjgxNEwyMTAwLjg5Nyw5MjIuODE0TDIxMDEuMTQxLDkyMi4zMjZDMjEwMS4xNDEsOTIxLjc1NiAyMTAxLjA1OSw5MjEuMDI0IDIxMDAuODk3LDkyMC4xMjlMMjEwMS4xNDEsOTE4LjQyQzIxMDAuOTc4LDkxNi44NzQgMjEwMC44OTcsOTE1LjMyNyAyMTAwLjg5Nyw5MTMuNzgxTDIxMDAuODk3LDkxMy41MzdDMjEwMC44OTcsOTEzLjM3NCAyMTAwLjgxNSw5MTMuMjkzIDIxMDAuNjUyLDkxMy4yOTNDMjEwMC45NzgsOTEyLjc2NCAyMTAxLjE0MSw5MTIuMzU3IDIxMDEuMTQxLDkxMi4wNzJDMjEwMC44MTUsOTExLjU0MyAyMTAwLjY1Miw5MTEuMTM2IDIxMDAuNjUyLDkxMC44NTJMMjEwMC44OTcsOTA3LjQzNEwyMTAwLjY1Miw5MDcuNDM0QzIxMDAuOTc4LDkwNi45MDUgMjEwMS4xNDEsOTA2LjQxNiAyMTAxLjE0MSw5MDUuOTY5TDIxMDEuMTQxLDkwMy43NzFDMjEwMS4xNDEsOTAyLjk1OCAyMTAwLjk3OCw5MDIuNTUxIDIxMDAuNjUyLDkwMi41NTFMMjEwMC44OTcsOTAyLjA2MkMyMTAwLjg5Nyw5MDEuNDkzIDIxMDAuODE1LDkwMC43NiAyMTAwLjY1Miw4OTkuODY1QzIxMDEuMTQxLDg5OS4wMTEgMjEwMS4zODUsODk4LjE5NyAyMTAxLjM4NSw4OTcuNDI0QzIxMDEuMzg1LDg5Ny4yNjEgMjEwMS4zMDMsODk3LjE4IDIxMDEuMTQxLDg5Ny4xOEwyMTAxLjM4NSw4OTYuNjkxTDIxMDEuMzg1LDg5NS45NTlDMjEwMS4wNTksODk1LjMwOCAyMTAwLjgxNSw4OTQuOTgyIDIxMDAuNjUyLDg5NC45ODJMMjEwMC44OTcsODk0LjQ5NEwyMTAwLjg5Nyw4OTMuNzYyQzIxMDAuODk3LDg5My41OTkgMjEwMC44MTUsODkzLjUxOCAyMTAwLjY1Miw4OTMuNTE4QzIxMDEuMTQxLDg5Mi40NiAyMTAxLjM4NSw4OTEuNzI3IDIxMDEuMzg1LDg5MS4zMkwyMTAxLjM4NSw4OTEuMDc2QzIxMDEuMDU5LDg5MC40MjUgMjEwMC44MTUsODkwLjEgMjEwMC42NTIsODkwLjFDMjEwMC45NzgsODg5LjU3MSAyMTAxLjE0MSw4ODkuMDgyIDIxMDEuMTQxLDg4OC42MzVMMjEwMS4xNDEsODg3LjY1OEMyMTAxLjE0MSw4ODcuMDg5IDIxMDEuMDU5LDg4Ni4zNTYgMjEwMC44OTcsODg1LjQ2MUMyMTAxLjA1OSw4ODUuMjE3IDIxMDEuMTQxLDg4NC43MjggMjEwMS4xNDEsODgzLjk5NkwyMTAwLjg5Nyw4ODMuOTk2TDIxMDEuMTQxLDg4My41MDhMMjEwMS4xNDEsODgzLjI2NEMyMTAxLjE0MSw4ODIuMTI0IDIxMDAuOTc4LDg4MS41NTUgMjEwMC42NTIsODgxLjU1NUMyMTAwLjk3OCw4ODAuNzQxIDIxMDEuMjIyLDg4MC4zMzQgMjEwMS4zODUsODgwLjMzNEwyMTAxLjE0MSw4NzkuODQ2TDIxMDEuMTQxLDg3OC4xMzdDMjEwMS4xNDEsODc3Ljk3NCAyMTAwLjk3OCw4NzcuMzIzIDIxMDAuNjUyLDg3Ni4xODRDMjEwMC43NzQsODc1LjIwNyAyMTAxLjAxOSw4NzQuNzE5IDIxMDEuMzg1LDg3NC43MTlDMjEwMS4wNTksODczLjkwNSAyMTAwLjgxNSw4NzMuNDk4IDIxMDAuNjUyLDg3My40OThDMjEwMC45NzgsODcyLjY0NCAyMTAxLjE0MSw4NzEuOTkyIDIxMDEuMTQxLDg3MS41NDVDMjEwMC45NzgsODcxLjA1NyAyMTAwLjgxNSw4NzAuODEyIDIxMDAuNjUyLDg3MC44MTJDMjEwMC45NzgsODcwLjI4NCAyMTAxLjE0MSw4NjkuODc3IDIxMDEuMTQxLDg2OS41OTJMMjEwMC44OTcsODY4LjYxNUwyMTAxLjE0MSw4NjguMTI3TDIxMDAuNjUyLDg2Ni45MDZDMjEwMC43NzQsODY2LjI1NSAyMTAwLjkzNyw4NjUuOTMgMjEwMS4xNDEsODY1LjkzTDIxMDAuODk3LDg2NC45NTNMMjEwMS4xNDEsODYyLjUxMkMyMTAwLjk3OCw4NjIuMDIzIDIxMDAuODE1LDg2MS43NzkgMjEwMC42NTIsODYxLjc3OUwyMTAwLjg5Nyw4NTguODVMMjEwMC44OTcsODU1LjY3NkMyMTAwLjg5Nyw4NTUuMTA2IDIxMDAuOTc4LDg1NC4zNzQgMjEwMS4xNDEsODUzLjQ3OEMyMTAxLjAxOSw4NTIuODI3IDIxMDAuODU2LDg1Mi41MDIgMjEwMC42NTIsODUyLjUwMkwyMTAxLjE0MSw4NTEuNTI1QzIxMDAuODE1LDg1MC45OTYgMjEwMC42NTIsODUwLjUwOCAyMTAwLjY1Miw4NTAuMDYxTDIxMDAuNjUyLDg0OS44MTZMMjEwMS4xNDEsODQ4LjEwN0wyMTAwLjY1Miw4NDcuMTMxQzIxMDAuODk3LDg0Ny4xMzEgMjEwMS4zODUsODQ2LjM5OCAyMTAyLjExNyw4NDQuOTM0TDIxMDIuNjA2LDg0NC45MzRMMjEwMy44MjYsODQ1LjE3OEMyMTA0LjQ3Nyw4NDUuMDU2IDIxMDQuODAzLDg0NC44OTMgMjEwNC44MDMsODQ0LjY4OVpNMjExOS40NTEsODUxLjAzN0wyMTE3Ljc0Miw4NTAuNTQ5QzIxMTYuMzE4LDg1MC41NDkgMjExNC43NzIsODUxLjExOCAyMTEzLjEwNCw4NTIuMjU4QzIxMTIuMDQ2LDg1Mi4yNTggMjExMC45MDYsODUzLjE1MyAyMTA5LjY4Niw4NTQuOTQzTDIxMDkuNjg2LDg1NS42NzZDMjEwOS42ODYsODU3LjUwNyAyMTA5Ljc2Nyw4NTkuODY3IDIxMDkuOTMsODYyLjc1NkMyMTA5LjQ0MSw4NjMuNTcgMjEwOS4xOTcsODY0LjIyMSAyMTA5LjE5Nyw4NjQuNzA5TDIxMDkuMTk3LDg2NS42ODZDMjEwOS4zNiw4NjYuNzg0IDIxMDkuNjA0LDg2Ny4zNTQgMjEwOS45Myw4NjcuMzk1QzIxMDkuNjA0LDg2Ny45MjMgMjEwOS40NDEsODY4LjQxMiAyMTA5LjQ0MSw4NjguODU5QzIxMDkuNDQxLDg2OS4yNjYgMjEwOS42ODYsODcwLjI0MyAyMTEwLjE3NCw4NzEuNzg5QzIxMTAuMTc0LDg3Mi4zMTggMjEwOS44NDgsODczLjA1IDIxMDkuMTk3LDg3My45ODZMMjEwOS4xOTcsODc0LjQ3NUwyMTA5LjY4Niw4NzUuMjA3QzIxMDkuMzYsODc3LjI0MiAyMTA5LjE5Nyw4NzguNDYyIDIxMDkuMTk3LDg3OC44NjlDMjEwOS41MjMsODc5LjAzMiAyMTA5Ljc2Nyw4NzkuMTEzIDIxMDkuOTMsODc5LjExM0wyMTA5LjY4Niw4ODEuMzExTDIxMDkuOTMsODg0LjI0QzIxMDkuNjA0LDg4NC44NTEgMjEwOS40NDEsODg1LjUwMiAyMTA5LjQ0MSw4ODYuMTkzQzIxMDkuOTMsODg2LjgwNCAyMTEwLjE3NCw4ODcuMjkyIDIxMTAuMTc0LDg4Ny42NThDMjEwOS41MjMsODg4LjYzNSAyMTA5LjE5Nyw4ODkuMzY3IDIxMDkuMTk3LDg4OS44NTVDMjEwOS4xOTcsODkwLjEgMjEwOS41MjMsODkwLjQyNSAyMTEwLjE3NCw4OTAuODMyQzIxMDkuNjg2LDg5MS40ODMgMjEwOS4zNiw4OTMuMDI5IDIxMDkuMTk3LDg5NS40NzFMMjExMC40MTgsODk2LjIwM0wyMTA5LjY4Niw4OTcuNDI0TDIxMDkuNjg2LDg5OS42MjFDMjEwOS42ODYsODk5Ljc4NCAyMTA5Ljc2Nyw4OTkuODY1IDIxMDkuOTMsODk5Ljg2NUMyMTA5LjYwNCw5MDAuMzUzIDIxMDkuNDQxLDkwMC45MjMgMjEwOS40NDEsOTAxLjU3NEMyMTA5LjQ0MSw5MDIuODc2IDIxMDkuNTg0LDkwMy41MjcgMjEwOS44NjksOTAzLjUyN0wyMTA5LjYyNSw5MDQuOTkyQzIxMDkuNjI1LDkwNS43NjUgMjEwOS43MDYsOTA2LjU3OSAyMTA5Ljg2OSw5MDcuNDM0QzIxMDkuNTg0LDkwOS45NTYgMjEwOS40NDEsOTExLjk5MSAyMTA5LjQ0MSw5MTMuNTM3TDIxMDkuNjg2LDkxMy41MzdMMjEwOS40NDEsOTE0LjAyNUwyMTA5LjQ0MSw5MTQuMjdDMjEwOS42MDQsOTE1LjM2OCAyMTA5Ljg0OCw5MTUuOTM4IDIxMTAuMTc0LDkxNS45NzhDMjExMC4xNzQsOTE2LjE0MSAyMTA5Ljg0OCw5MTYuNjMgMjEwOS4xOTcsOTE3LjQ0M0wyMTA5LjQ0MSw5MTguNjY0QzIxMDkuMjc5LDkxOS4zMTUgMjEwOS4xOTcsOTE5Ljg4NSAyMTA5LjE5Nyw5MjAuMzczQzIxMDkuMTk3LDkyMS45MTkgMjExMS43Miw5MjMuNzEgMjExNi43NjYsOTI1Ljc0NEwyMTE3Ljc0Miw5MjUuNzQ0QzIxMjEuNjA4LDkyNC40NDIgMjEyMy44ODYsOTIzLjc5MSAyMTI0LjU3OCw5MjMuNzkxTDIxMjQuODIyLDkyMi41N0wyMTI0LjU3OCw5MjEuMzVDMjEyNC44MjIsOTIxLjM1IDIxMjUuMDY2LDkyMS4xMDUgMjEyNS4zMTEsOTIwLjYxN0wyMTI1LjMxMSw5MTYuNDY3QzIxMjUuMzExLDkxNi4zMDQgMjEyNS4yMjksOTE2LjIyMyAyMTI1LjA2Niw5MTYuMjIzQzIxMjUuMzkyLDkxNS42OTQgMjEyNS41NTUsOTE1LjI4NyAyMTI1LjU1NSw5MTUuMDAyQzIxMjUuMjI5LDkxNC40NzMgMjEyNS4wNjYsOTE0LjA2NiAyMTI1LjA2Niw5MTMuNzgxTDIxMjUuMzExLDkxMC4zNjNMMjEyNS4wNjYsOTEwLjM2M0MyMTI1LjM5Miw5MDkuODM0IDIxMjUuNTU1LDkwOS4zNDYgMjEyNS41NTUsOTA4Ljg5OEMyMTI1LjU1NSw5MDguNzM2IDIxMjUuNDczLDkwOC40OTIgMjEyNS4zMTEsOTA4LjE2NkwyMTI1LjU1NSw5MDYuNzAxQzIxMjUuNTU1LDkwNS44ODcgMjEyNS4zOTIsOTA1LjQ4IDIxMjUuMDY2LDkwNS40OEwyMTI1LjMxMSw5MDQuOTkyQzIxMjUuMzExLDkwNC40MjMgMjEyNS4yMjksOTAzLjY5IDIxMjUuMDY2LDkwMi43OTVDMjEyNS41NTUsOTAxLjk0IDIxMjUuNzk5LDkwMS4xMjcgMjEyNS43OTksOTAwLjM1M0MyMTI1Ljc5OSw5MDAuMTkxIDIxMjUuNzE3LDkwMC4xMDkgMjEyNS41NTUsOTAwLjEwOUwyMTI1Ljc5OSw4OTkuNjIxTDIxMjUuMDY2LDg5Ny4xOEMyMTI1LjA2Niw4OTYuNzczIDIxMjUuMzExLDg5NS43OTYgMjEyNS43OTksODk0LjI1TDIxMjUuNzk5LDg5NC4wMDZDMjEyNS40NzMsODkzLjM1NSAyMTI1LjIyOSw4OTMuMDI5IDIxMjUuMDY2LDg5My4wMjlDMjEyNS4zOTIsODkyLjUgMjEyNS41NTUsODkyLjAxMiAyMTI1LjU1NSw4OTEuNTY0TDIxMjUuNTU1LDg5MC41ODhDMjEyNS41NTUsODkwLjAxOCAyMTI1LjQ3Myw4ODkuMjg2IDIxMjUuMzExLDg4OC4zOTFDMjEyNS40NzMsODg4LjE0NiAyMTI1LjU1NSw4ODcuNjU4IDIxMjUuNTU1LDg4Ni45MjZMMjEyNS4zMTEsODg2LjkyNkwyMTI1LjU1NSw4ODYuNDM3TDIxMjUuNTU1LDg4Ni4xOTNDMjEyNS41NTUsODg1LjA1NCAyMTI1LjM5Miw4ODQuNDg0IDIxMjUuMDY2LDg4NC40ODRDMjEyNS4zOTIsODgzLjY3MSAyMTI1LjYzNiw4ODMuMjY0IDIxMjUuNzk5LDg4My4yNjRMMjEyNS41NTUsODgyLjc3NUwyMTI1LjU1NSw4ODEuMDY2QzIxMjUuNTU1LDg4MC45MDQgMjEyNS4zOTIsODgwLjI1MyAyMTI1LjA2Niw4NzkuMTEzTDIxMjUuMDY2LDg3Ny42NDhDMjEyNS4wNjYsODc2Ljk5NyAyMTI1LjIyOSw4NzUuOTM5IDIxMjUuNTU1LDg3NC40NzVDMjEyNS4zOTIsODczLjk4NiAyMTI1LjIyOSw4NzMuNzQyIDIxMjUuMDY2LDg3My43NDJMMjEyNS4zMTEsODczLjI1NEwyMTI1LjMxMSw4NzAuODEyQzIxMjUuMzExLDg3MC40NDYgMjEyNS4yMjksODcwLjEyMSAyMTI1LjA2Niw4NjkuODM2QzIxMjUuMTg5LDg2OS4xODUgMjEyNS4zNTEsODY4Ljg1OSAyMTI1LjU1NSw4NjguODU5TDIxMjUuMzExLDg2Ny44ODNMMjEyNS41NTUsODY1LjQ0MUMyMTI1LjM5Miw4NjQuOTUzIDIxMjUuMjI5LDg2NC43MDkgMjEyNS4wNjYsODY0LjcwOUwyMTI1LjMxMSw4NjEuNzc5TDIxMjUuMzExLDg1OC42MDVDMjEyNS4zMTEsODU4LjAzNiAyMTI1LjM5Miw4NTcuMzAzIDIxMjUuNTU1LDg1Ni40MDhDMjEyNS40MzMsODU1Ljc1NyAyMTI1LjI3LDg1NS40MzIgMjEyNS4wNjYsODU1LjQzMkwyMTI1LjU1NSw4NTQuNDU1QzIxMjUuMjI5LDg1My45MjYgMjEyNS4wNjYsODUzLjQzOCAyMTI1LjA2Niw4NTIuOTlMMjEyNS4wNjYsODUyLjc0NkwyMTI1LjU1NSw4NTEuMDM3TDIxMjQuODIyLDg1MC41NDlMMjEyNC4zMzQsODUwLjU0OUwyMTIyLjg2OSw4NTAuNzkzQzIxMjIuMzQsODUwLjQ2NyAyMTIxLjg1Miw4NTAuMzA1IDIxMjEuNDA0LDg1MC4zMDVMMjEyMS4xNiw4NTAuMzA1QzIxMjAuNTUsODUwLjc5MyAyMTE5Ljk4LDg1MS4wMzcgMjExOS40NTEsODUxLjAzN1pNMjEzMS42NTgsODUyLjUwMkMyMTMxLjY1OCw4NTMuMzE2IDIxMzEuODIxLDg1My43MjMgMjEzMi4xNDcsODUzLjcyM0MyMTMxLjgyMSw4NTQuMjExIDIxMzEuNjU4LDg1NC43ODEgMjEzMS42NTgsODU1LjQzMkMyMTMxLjY5OSw4NTYuNzM0IDIxMzEuODYyLDg1Ny4zODUgMjEzMi4xNDcsODU3LjM4NUwyMTMxLjkwMiw4NTcuODczTDIxMzEuOTAyLDg1OC42MDVDMjEzMS45MDIsODU4Ljc2OCAyMTMxLjk4NCw4NTguODUgMjEzMi4xNDcsODU4Ljg1TDIxMzEuNjU4LDg2MC41NTlDMjEzMi4xNDcsODYxLjM3MiAyMTMyLjM5MSw4NjIuMTg2IDIxMzIuMzkxLDg2M0wyMTMyLjM5MSw4NjMuNzMyTDIxMzQuNTg4LDg2My43MzJDMjEzNS43NjgsODY0LjA1OCAyMTM2LjQxOSw4NjQuMjIxIDIxMzYuNTQxLDg2NC4yMjFMMjEzNy4wMjksODY0LjIyMUwyMTM4LjczOCw4NjMuNzMyQzIxMzguNzc5LDg2NC4wNTggMjEzOC45NDIsODY0LjIyMSAyMTM5LjIyNyw4NjQuMjIxTDIxMzkuNzE1LDg2NC4yMjFDMjE0MC4wODEsODY0LjIyMSAyMTQwLjQwNyw4NjQuMTM5IDIxNDAuNjkxLDg2My45NzdDMjE0NC42MzgsODY1LjQwMSAyMTQ3LjA4LDg2Ny4wMjggMjE0OC4wMTYsODY4Ljg1OUwyMTQ4Ljk5Miw4NzMuMDFDMjE0OC43ODksODc1LjQ1MSAyMTQ4LjIxOSw4NzYuNjcyIDIxNDcuMjgzLDg3Ni42NzJDMjE0Ni45NTgsODc2LjcxMyAyMTQ2Ljc5NSw4NzYuODc1IDIxNDYuNzk1LDg3Ny4xNkwyMTQ2Ljc5NSw4NzguNjI1QzIxNDQuODgzLDg3OS45MjcgMjE0My4zMzYsODgwLjU3OCAyMTQyLjE1Niw4ODAuNTc4QzIxNDIuMTU2LDg4MC45MDQgMjE0MS45OTQsODgxLjA2NiAyMTQxLjY2OCw4ODEuMDY2QzIxMzguOTAxLDg4MS4xMDcgMjEzNy41MTgsODgxLjI3IDIxMzcuNTE4LDg4MS41NTVMMjEzNy4wMjksODgxLjMxMUwyMTM2LjI5Nyw4ODEuMzExTDIxMzUuMDc2LDg4Mi4wNDNDMjEzNC40MjUsODgxLjg4IDIxMzMuODU2LDg4MS42MzYgMjEzMy4zNjcsODgxLjMxMUwyMTMyLjM5MSw4ODEuMzExQzIxMzEuOTAyLDg4My41MDggMjEzMS42NTgsODg0LjY0NyAyMTMxLjY1OCw4ODQuNzI4TDIxMzEuOTAyLDg4NC43MjhMMjEzMS42NTgsODg1LjIxN0wyMTMxLjY1OCw4ODUuNzA1QzIxMzEuNjk5LDg4Ni42NDEgMjEzMS45NDMsODg3LjUzNiAyMTMyLjM5MSw4ODguMzkxQzIxMzIuMDY1LDg4OS4wNDIgMjEzMS45MDIsODg5LjkzNyAyMTMxLjkwMiw4OTEuMDc2TDIxMzEuOTAyLDg5My4wMjlDMjEzMS45MDIsODkzLjE5MiAyMTMxLjk4NCw4OTMuMjczIDIxMzIuMTQ3LDg5My4yNzNMMjEzMS45MDIsODkzLjc2MkwyMTMxLjkwMiw4OTQuMDA2QzIxMzEuOTAyLDg5NC44NiAyMTMyLjQ3Miw4OTUuNjc0IDIxMzMuNjExLDg5Ni40NDdDMjEzMy42MTEsODk3LjEzOSAyMTM0LjgzMiw4OTkuMDExIDIxMzcuMjczLDkwMi4wNjJDMjEzNy4yNzMsOTAyLjgzNiAyMTM3Ljg0Myw5MDMuODk0IDIxMzguOTgyLDkwNS4yMzZDMjEzOC45ODIsOTA2LjcwMSAyMTM5LjU1Miw5MDcuNDM0IDIxNDAuNjkxLDkwNy40MzRDMjE0MC42OTEsOTA4LjI4OCAyMTQxLjY2OCw5MDkuOTk3IDIxNDMuNjIxLDkxMi41NjFDMjE0My42MjEsOTEzLjA4OSAyMTQ0LjEwOSw5MTMuNjU5IDIxNDUuMDg2LDkxNC4yN0MyMTQ1LjA4Niw5MTUuNTcyIDIxNDUuNTc0LDkxNi4yMjMgMjE0Ni41NTEsOTE2LjIyM0MyMTQ4Ljk5Miw5MjAuMzMyIDIxNTAuMjEzLDkyMi42MTEgMjE1MC4yMTMsOTIzLjA1OUMyMTUwLjIxMyw5MjMuODcyIDIxNTEuOTIyLDkyNC42MDUgMjE1NS4zNCw5MjUuMjU2QzIxNTUuMzgxLDkyNS41ODEgMjE1NS41NDMsOTI1Ljc0NCAyMTU1LjgyOCw5MjUuNzQ0QzIxNTguNzU4LDkyNS41IDIxNjAuMjIzLDkyNS4wOTMgMjE2MC4yMjMsOTI0LjUyM0wyMTYxLjQ0Myw5MjQuNzY4TDIxNjEuNjg4LDkyNC43NjhMMjE2NC44NjEsOTIyLjA4MkwyMTY0Ljg2MSw5MjEuMTA1QzIxNjQuODYxLDkyMC45NDMgMjE2NC43OCw5MjAuODYxIDIxNjQuNjE3LDkyMC44NjFDMjE2NC45NDMsOTIwLjI1MSAyMTY1LjEwNiw5MTkuNiAyMTY1LjEwNiw5MTguOTA4QzIxNjQuNjE3LDkxNS4xNjUgMjE2My41NTksOTEzLjI5MyAyMTYxLjkzMiw5MTMuMjkzTDIxNjIuMTc2LDkxMS41ODRDMjE2MS4xMTgsOTEwLjk3NCAyMTU5Ljg5Nyw5MDkuNTA5IDIxNTguNTE0LDkwNy4xODlDMjE1OC4yNyw5MDcuMTg5IDIxNTcuOTQ0LDkwNy4wMjcgMjE1Ny41MzcsOTA2LjcwMUwyMTU3Ljc4MSw5MDUuNDhMMjE1Ny43ODEsOTA0Ljk5MkMyMTU2LjMxNiw5MDMuODEyIDIxNTUuNTg0LDkwMi45OTggMjE1NS41ODQsOTAyLjU1MUwyMTU1LjgyOCw5MDIuMDYyTDIxNTUuODI4LDkwMS4zM0MyMTU0LjUyNiw5MDAuNzYgMjE1My4zODcsODk5LjIxNCAyMTUyLjQxLDg5Ni42OTFDMjE1MS4zMTIsODk2LjY5MSAyMTUwLjc2Miw4OTUuNzE1IDIxNTAuNzYyLDg5My43NjJDMjE1MC4yMzMsODkzLjc2MiAyMTQ5Ljk2OSw4OTMuNTE4IDIxNDkuOTY5LDg5My4wMjlDMjE1MC40NTcsODkyLjI1NiAyMTUwLjcwMSw4OTEuNzY4IDIxNTAuNzAxLDg5MS41NjRMMjE1Mi4xNjYsODkxLjU2NEMyMTUyLjYxNCw4OTAuNzEgMjE1NC4xNiw4ODkuOTc4IDIxNTYuODA1LDg4OS4zNjdDMjE1Ni44MDUsODg4LjUxMyAyMTU3Ljc4MSw4ODcuNTM2IDIxNTkuNzM0LDg4Ni40MzdDMjE2MC42Nyw4ODQuNTI1IDIxNjEuNTY1LDg4My4zMDQgMjE2Mi40Miw4ODIuNzc1QzIxNjQuMDQ4LDg3OS4xNTQgMjE2NC44NjEsODc2Ljc5NCAyMTY0Ljg2MSw4NzUuNjk1TDIxNjQuNjE3LDg3NS4yMDdDMjE2NC45NDMsODc0LjU5NyAyMTY1LjEwNiw4NzMuOTQ2IDIxNjUuMTA2LDg3My4yNTRMMjE2NC44NjEsODcwLjgxMkMyMTY1LjAyNCw4NjkuOTE3IDIxNjUuMTA2LDg2OS4xODUgMjE2NS4xMDYsODY4LjYxNUMyMTY0LjYxNyw4NjguNjE1IDIxNjQuMjkyLDg2Ny45NjQgMjE2NC4xMjksODY2LjY2MkwyMTY0LjM3Myw4NjUuMTk3QzIxNjMuNTE5LDg2NC41NDYgMjE2MS45NzIsODYyLjU5MyAyMTU5LjczNCw4NTkuMzM4TDIxNTguMDI1LDg1OC44NUwyMTU4LjAyNSw4NTcuMzg1QzIxNTguMDI1LDg1Ny4wNTkgMjE1Ny44NjMsODU2Ljg5NiAyMTU3LjUzNyw4NTYuODk2TDIxNTcuMjkzLDg1Ni44OTZMMjE1Ni4wNzIsODU3LjE0MUMyMTU2LjA3Miw4NTYuNTMgMjE1NS4zNCw4NTUuOTYxIDIxNTMuODc1LDg1NS40MzJDMjE1My44NzUsODU1LjAyNSAyMTUzLjIyNCw4NTQuNjE4IDIxNTEuOTIyLDg1NC4yMTFDMjE1MS44NDEsODUzLjYwMSAyMTUwLjc4Myw4NTMuMDMxIDIxNDguNzQ4LDg1Mi41MDJMMjE0NC4zNTQsODUxLjI4MUwyMTQyLjg4OSw4NTEuMjgxQzIxNDIuNzI2LDg1MS4yODEgMjE0Mi42NDUsODUxLjM2MyAyMTQyLjY0NSw4NTEuNTI1QzIxNDIuMDc1LDg1MS4wMzcgMjE0MC42OTEsODUwLjcxMiAyMTM4LjQ5NCw4NTAuNTQ5TDIxMzcuNTE4LDg1MS4wMzdDMjEzNi42MjIsODUwLjg3NCAyMTM1Ljk3MSw4NTAuNzkzIDIxMzUuNTY1LDg1MC43OTNMMjEzNC41ODgsODUxLjAzN0wyMTMzLjM2Nyw4NTAuMzA1TDIxMzIuODc5LDg1MC4zMDVDMjEzMi4zOTEsODUwLjMwNSAyMTMxLjk4NCw4NTEuMDM3IDIxMzEuNjU4LDg1Mi41MDJaIiBzdHlsZT0iZmlsbDpyZ2IoMTI4LDEyOCwxMjgpO2ZpbGwtcnVsZTpub256ZXJvOyIvPgogICAgICAgICAgICA8cGF0aCBkPSJNMjE3NS43ODcsODQ0LjY4OUMyMTc2LjU2LDg0NS4wMTUgMjE3Ny41MzYsODQ1LjE3OCAyMTc4LjcxNiw4NDUuMTc4QzIxNzguOTIsODQ1LjE3OCAyMTc5LjczNCw4NDUuMDk2IDIxODEuMTU4LDg0NC45MzRDMjE4MS44MDksODQ1LjA1NiAyMTgyLjEzNCw4NDUuMjE4IDIxODIuMTM0LDg0NS40MjJDMjE4My4yNzQsODQ1LjI1OSAyMTg0LjAwNiw4NDUuMDk2IDIxODQuMzMyLDg0NC45MzRMMjE4Ni4wNDEsODQ1LjE3OEMyMTg2LjQ0Nyw4NDUuMTc4IDIxODcuMDk5LDg0NS4wNzYgMjE4Ny45OTQsODQ0Ljg3M0MyMTg4Ljg0OCw4NDUuMDM1IDIxODkuNjYyLDg0NS4xMTcgMjE5MC40MzUsODQ1LjExN0MyMTkyLjQ3LDg0NS4xMTcgMjE5My40ODcsODQ0Ljk3NCAyMTkzLjQ4Nyw4NDQuNjg5QzIxOTQuMjE5LDg0NS4wOTYgMjE5NS4wMzMsODQ1LjMgMjE5NS45MjgsODQ1LjNMMjE5NS45MjgsODQ0LjkzNEwyMTk2LjQxNyw4NDUuM0wyMTk3LjE0OSw4NDUuM0MyMTk3LjMxMiw4NDUuMyAyMTk3LjM5Myw4NDUuMTc4IDIxOTcuMzkzLDg0NC45MzRMMjE5Ny44ODEsODQ1LjNMMjE5OS4xMDIsODQ1LjNDMjE5OS45MTYsODQ1LjMgMjIwMC4zMjMsODQ1LjA5NiAyMjAwLjMyMyw4NDQuNjg5QzIyMDAuODUyLDg0NS4wOTYgMjIwMS4zNCw4NDUuMyAyMjAxLjc4OCw4NDUuM0wyMjAyLjUyLDg0NS4zQzIyMDMuMzM0LDg0NS4zIDIyMDMuNzQxLDg0NS4wOTYgMjIwMy43NDEsODQ0LjY4OUMyMjA1Ljg1Nyw4NDUuMTM3IDIyMDYuOTE1LDg0NS40MjIgMjIwNi45MTUsODQ1LjU0NEMyMjA3LjcyOCw4NDUuMTM3IDIyMDguMTM1LDg0NC44NTIgMjIwOC4xMzUsODQ0LjY4OUwyMjA4LjYyNCw4NDQuOTM0TDIyMDkuMzU2LDg0NC45MzRDMjIwOS41MTksODQ0LjkzNCAyMjA5LjYsODQ0Ljg1MiAyMjA5LjYsODQ0LjY4OUMyMjEwLjAwNyw4NDQuNjg5IDIyMTAuNjU4LDg0NS4zNCAyMjExLjU1Myw4NDYuNjQzQzIyMTEuMjI4LDg0Ny4xNzIgMjIxMS4wNjUsODQ3LjU3OCAyMjExLjA2NSw4NDcuODYzQzIyMTEuMjI4LDg0OC4zNTIgMjIxMS4zOTEsODQ4LjU5NiAyMjExLjU1Myw4NDguNTk2QzIyMTEuMDY1LDg0OS40MDkgMjIxMC44MjEsODUwLjA2MSAyMjEwLjgyMSw4NTAuNTQ5QzIyMTAuODYyLDg1MS4yIDIyMTEuMDI0LDg1MS41MjUgMjIxMS4zMDksODUxLjUyNUMyMjEwLjk4NCw4NTIuMDU0IDIyMTAuODIxLDg1Mi41NDMgMjIxMC44MjEsODUyLjk5QzIyMTAuODIxLDg1My44MDQgMjIxMC45ODQsODU0LjIxMSAyMjExLjMwOSw4NTQuMjExQzIyMTAuOTg0LDg1NC42OTkgMjIxMC44MjEsODU1LjI2OSAyMjEwLjgyMSw4NTUuOTJDMjIxMC44NjIsODU3LjIyMiAyMjExLjAyNCw4NTcuODczIDIyMTEuMzA5LDg1Ny44NzNMMjIxMS4wNjUsODU4LjM2MUwyMjExLjA2NSw4NTkuMDk0QzIyMTEuMDY1LDg1OS4yNTYgMjIxMS4xNDYsODU5LjMzOCAyMjExLjMwOSw4NTkuMzM4TDIyMTAuODIxLDg2MS4wNDdDMjIxMS4zMDksODYxLjg2MSAyMjExLjU1Myw4NjIuNjc0IDIyMTEuNTUzLDg2My40ODhDMjIxMS41NTMsODYzLjk3NyAyMjExLjMwOSw4NjUuMTE2IDIyMTAuODIxLDg2Ni45MDZMMjIxMC44MjEsODY3LjE1QzIyMTAuODIxLDg2Ny4zMTMgMjIxMC45MDIsODY3LjM5NSAyMjExLjA2NSw4NjcuMzk1QzIyMTAuOTAyLDg2Ny43MiAyMjEwLjgyMSw4NjcuOTY0IDIyMTAuODIxLDg2OC4xMjdDMjIxMS4xODcsODY5LjkxNyAyMjExLjQzMSw4NzAuODEyIDIyMTEuNTUzLDg3MC44MTJMMjIxMC44MjEsODcyLjAzM0MyMjExLjA2NSw4NzMuOTg2IDIyMTEuMzA5LDg3NC45NjMgMjIxMS41NTMsODc0Ljk2M0MyMjExLjIyOCw4NzUuNzc3IDIyMTEuMDY1LDg3Ni40MjggMjIxMS4wNjUsODc2LjkxNkMyMjExLjA2NSw4NzYuOTk3IDIyMTEuMjI4LDg3Ny44OTMgMjIxMS41NTMsODc5LjYwMkMyMjExLjIyOCw4ODAuMTMxIDIyMTEuMDY1LDg4MC41MzcgMjIxMS4wNjUsODgwLjgyMkMyMjExLjM5MSw4ODEuMzUxIDIyMTEuNTUzLDg4MS44MzkgMjIxMS41NTMsODgyLjI4N0MyMjExLjA2NSw4ODMuODMzIDIyMTAuODIxLDg4NC44MSAyMjEwLjgyMSw4ODUuMjE3TDIyMTEuMDY1LDg4NS4yMTdMMjIxMC44MjEsODg1LjcwNUwyMjEwLjgyMSw4ODYuMTkzQzIyMTAuODYyLDg4Ny4xMjkgMjIxMS4xMDYsODg4LjAyNCAyMjExLjU1Myw4ODguODc5QzIyMTEuMjI4LDg4OS41MyAyMjExLjA2NSw4OTAuNDI1IDIyMTEuMDY1LDg5MS41NjRMMjIxMS4wNjUsODkzLjUxOEMyMjExLjA2NSw4OTMuNjggMjIxMS4xNDYsODkzLjc2MiAyMjExLjMwOSw4OTMuNzYyTDIyMTEuMDY1LDg5NC4yNUwyMjExLjA2NSw4OTQuNDk0QzIyMTEuMTA2LDg5NS4zMDggMjIxMS4yNjgsODk1LjcxNSAyMjExLjU1Myw4OTUuNzE1TDIyMTEuMzA5LDg5Ni4yMDNMMjIxMS4zMDksODk3LjkxMkMyMjExLjMwOSw4OTguMDc1IDIyMTEuMzkxLDg5OC4xNTYgMjIxMS41NTMsODk4LjE1NkwyMjExLjA2NSw4OTkuMTMzTDIyMTEuMzA5LDkwMC4zNTNDMjIxMC45ODQsOTAyLjc5NSAyMjEwLjgyMSw5MDQuNTg1IDIyMTAuODIxLDkwNS43MjVMMjIxMS4wNjUsOTA1LjcyNUwyMjEwLjgyMSw5MDYuMjEzQzIyMTAuOTQzLDkwNi44NjQgMjIxMS4xMDYsOTA3LjE4OSAyMjExLjMwOSw5MDcuMTg5QzIyMTAuOTg0LDkwNy43MTggMjIxMC44MjEsOTA4LjIwNyAyMjEwLjgyMSw5MDguNjU0QzIyMTEuMTQ2LDkwOS40NjggMjIxMS4zOTEsOTA5Ljg3NSAyMjExLjU1Myw5MDkuODc1QzIyMTEuMjI4LDkxMC40MDQgMjIxMS4wNjUsOTEwLjg5MiAyMjExLjA2NSw5MTEuMzRMMjIxMS4wNjUsOTEyLjgwNUMyMjExLjA2NSw5MTIuOTY3IDIyMTEuMTQ2LDkxMy4wNDkgMjIxMS4zMDksOTEzLjA0OUwyMjExLjA2NSw5MTMuNTM3TDIyMTEuMDY1LDkxNC43NThDMjIxMS4wNjUsOTE0LjkyMSAyMjExLjE0Niw5MTUuMDAyIDIyMTEuMzA5LDkxNS4wMDJMMjIxMS4wNjUsOTE1LjQ5QzIyMTEuMTQ2LDkxNy4yODEgMjIxMS4zMDksOTE4LjE3NiAyMjExLjU1Myw5MTguMTc2TDIyMTEuMzA5LDkxOC42NjRMMjIxMS4zMDksOTE5Ljg4NUMyMjExLjMwOSw5MjAuMDQ4IDIyMTEuMzkxLDkyMC4xMjkgMjIxMS41NTMsOTIwLjEyOUMyMjExLjIyOCw5MjAuNjU4IDIyMTEuMDY1LDkyMS4wNjUgMjIxMS4wNjUsOTIxLjM1QzIyMTEuMzkxLDkyMS44NzkgMjIxMS41NTMsOTIyLjM2NyAyMjExLjU1Myw5MjIuODE0QzIyMTEuNTUzLDkyMy4xNCAyMjExLjMwOSw5MjMuNzEgMjIxMC44MjEsOTI0LjUyM0MyMjExLjAyNCw5MjUuNjYzIDIyMTEuMjY4LDkyNi4yMzIgMjIxMS41NTMsOTI2LjIzMkwyMjEwLjgyMSw5MjguNDNDMjIxMC45NDMsOTI5LjA4MSAyMjExLjEwNiw5MjkuNDA2IDIyMTEuMzA5LDkyOS40MDZDMjIxMS4zMDksOTMwLjE3OSAyMjEwLjMzMyw5MzAuODMgMjIwOC4zNzksOTMxLjM1OUwyMjA0Ljk2MSw5MzAuNjI3QzIyMDMuNjU5LDkzMC43OSAyMjAzLjAwOCw5MzEuMDM0IDIyMDMuMDA4LDkzMS4zNTlDMjIwMi40NzksOTMxLjAzNCAyMjAxLjk5MSw5MzAuODcxIDIyMDEuNTQ0LDkzMC44NzFDMjIwMS4zODEsOTMwLjg3MSAyMjAxLjI5OSw5MzAuOTUyIDIyMDEuMjk5LDkzMS4xMTVMMjIwMC4zMjMsOTMwLjYyN0MyMTk5LjM0Niw5MzAuNzQ5IDIxOTguODU4LDkzMC45MTIgMjE5OC44NTgsOTMxLjExNUwyMTk4LjM3LDkzMC44NzFMMjE5OC4xMjYsOTMwLjg3MUMyMTk3LjMxMiw5MzAuOTEyIDIxOTYuOTA1LDkzMS4wNzUgMjE5Ni45MDUsOTMxLjM1OUMyMTk2LjM3Niw5MzEuMDM0IDIxOTUuODg4LDkzMC44NzEgMjE5NS40NCw5MzAuODcxQzIxOTUuMjc3LDkzMC44NzEgMjE5NS4xOTYsOTMwLjk1MiAyMTk1LjE5Niw5MzEuMTE1QzIxOTQuMzgyLDkzMC43OSAyMTkzLjczMSw5MzAuNjI3IDIxOTMuMjQzLDkzMC42MjdMMjE5MS42NTYsOTMwLjg3MUwyMTkwLjkyMyw5MzAuODcxQzIxOTAuNzYxLDkzMC44NzEgMjE5MC42NzksOTMwLjk1MiAyMTkwLjY3OSw5MzEuMTE1QzIxOTAuMzk0LDkzMC45NTIgMjE4OS40MTgsOTMwLjc5IDIxODcuNzUsOTMwLjYyN0MyMTg2Ljc3Myw5MzAuODcxIDIxODYuMjg1LDkzMS4xMTUgMjE4Ni4yODUsOTMxLjM1OUwyMTg0LjU3Niw5MzEuMTE1TDIxODIuMTM0LDkzMS4xMTVMMjE4MS42NDYsOTMxLjM1OUMyMTgxLjY0Niw5MzEuMjM3IDIxODEuNDAyLDkzMC45OTMgMjE4MC45MTQsOTMwLjYyN0MyMTgwLjUwNyw5MzAuODcxIDIxNzkuNjEyLDkzMS4xMTUgMjE3OC4yMjgsOTMxLjM1OUwyMTc3LjAwNyw5MzAuNjI3TDIxNzYuNzYzLDkzMC42MjdDMjE3Ni4xMTIsOTMwLjk1MiAyMTc1Ljc4Nyw5MzEuMTk3IDIxNzUuNzg3LDkzMS4zNTlDMjE3NS4yNTgsOTMxLjAzNCAyMTc0Ljc2OSw5MzAuODcxIDIxNzQuMzIyLDkzMC44NzFMMjE3NC4zMjIsOTMxLjExNUwyMTczLjgzNCw5MzAuODcxTDIxNzMuMTAxLDkzMC44NzFMMjE3Mi42MTMsOTMxLjExNUMyMTcyLjEyNSw5MzAuMzgzIDIxNzEuODgsOTI5LjgxMyAyMTcxLjg4LDkyOS40MDZDMjE3Mi4wNDMsOTI3LjM3MiAyMTcyLjEyNSw5MjYuMTUxIDIxNzIuMTI1LDkyNS43NDRDMjE3Mi4xMjUsOTI0LjkzIDIxNzEuOTYyLDkyNC41MjMgMjE3MS42MzYsOTI0LjUyM0MyMTcxLjk2Miw5MjMuODcyIDIxNzIuMTI1LDkyMy4zMDMgMjE3Mi4xMjUsOTIyLjgxNEwyMTcxLjg4LDkyMi44MTRMMjE3Mi4xMjUsOTIyLjMyNkMyMTcyLjEyNSw5MjEuNzU2IDIxNzIuMDQzLDkyMS4wMjQgMjE3MS44OCw5MjAuMTI5TDIxNzIuMTI1LDkxOC40MkMyMTcxLjk2Miw5MTYuODc0IDIxNzEuODgsOTE1LjMyNyAyMTcxLjg4LDkxMy43ODFMMjE3MS44OCw5MTMuNTM3QzIxNzEuODgsOTEzLjM3NCAyMTcxLjc5OSw5MTMuMjkzIDIxNzEuNjM2LDkxMy4yOTNDMjE3MS45NjIsOTEyLjc2NCAyMTcyLjEyNSw5MTIuMzU3IDIxNzIuMTI1LDkxMi4wNzJDMjE3MS43OTksOTExLjU0MyAyMTcxLjYzNiw5MTEuMTM2IDIxNzEuNjM2LDkxMC44NTJMMjE3MS44OCw5MDcuNDM0TDIxNzEuNjM2LDkwNy40MzRDMjE3MS45NjIsOTA2LjkwNSAyMTcyLjEyNSw5MDYuNDE2IDIxNzIuMTI1LDkwNS45NjlMMjE3Mi4xMjUsOTAzLjc3MUMyMTcyLjEyNSw5MDIuOTU4IDIxNzEuOTYyLDkwMi41NTEgMjE3MS42MzYsOTAyLjU1MUwyMTcxLjg4LDkwMi4wNjJDMjE3MS44OCw5MDEuNDkzIDIxNzEuNzk5LDkwMC43NiAyMTcxLjYzNiw4OTkuODY1QzIxNzIuMTI1LDg5OS4wMTEgMjE3Mi4zNjksODk4LjE5NyAyMTcyLjM2OSw4OTcuNDI0QzIxNzIuMzY5LDg5Ny4yNjEgMjE3Mi4yODcsODk3LjE4IDIxNzIuMTI1LDg5Ny4xOEwyMTcyLjM2OSw4OTYuNjkxTDIxNzIuMzY5LDg5NS45NTlDMjE3Mi4wNDMsODk1LjMwOCAyMTcxLjc5OSw4OTQuOTgyIDIxNzEuNjM2LDg5NC45ODJMMjE3MS44OCw4OTQuNDk0TDIxNzEuODgsODkzLjc2MkMyMTcxLjg4LDg5My41OTkgMjE3MS43OTksODkzLjUxOCAyMTcxLjYzNiw4OTMuNTE4QzIxNzIuMTI1LDg5Mi40NiAyMTcyLjM2OSw4OTEuNzI3IDIxNzIuMzY5LDg5MS4zMkwyMTcyLjM2OSw4OTEuMDc2QzIxNzIuMDQzLDg5MC40MjUgMjE3MS43OTksODkwLjEgMjE3MS42MzYsODkwLjFDMjE3MS45NjIsODg5LjU3MSAyMTcyLjEyNSw4ODkuMDgyIDIxNzIuMTI1LDg4OC42MzVMMjE3Mi4xMjUsODg3LjY1OEMyMTcyLjEyNSw4ODcuMDg5IDIxNzIuMDQzLDg4Ni4zNTYgMjE3MS44OCw4ODUuNDYxQzIxNzIuMDQzLDg4NS4yMTcgMjE3Mi4xMjUsODg0LjcyOCAyMTcyLjEyNSw4ODMuOTk2TDIxNzEuODgsODgzLjk5NkwyMTcyLjEyNSw4ODMuNTA4TDIxNzIuMTI1LDg4My4yNjRDMjE3Mi4xMjUsODgyLjEyNCAyMTcxLjk2Miw4ODEuNTU1IDIxNzEuNjM2LDg4MS41NTVDMjE3MS45NjIsODgwLjc0MSAyMTcyLjIwNiw4ODAuMzM0IDIxNzIuMzY5LDg4MC4zMzRMMjE3Mi4xMjUsODc5Ljg0NkwyMTcyLjEyNSw4NzguMTM3QzIxNzIuMTI1LDg3Ny45NzQgMjE3MS45NjIsODc3LjMyMyAyMTcxLjYzNiw4NzYuMTg0QzIxNzEuNzU4LDg3NS4yMDcgMjE3Mi4wMDIsODc0LjcxOSAyMTcyLjM2OSw4NzQuNzE5QzIxNzIuMDQzLDg3My45MDUgMjE3MS43OTksODczLjQ5OCAyMTcxLjYzNiw4NzMuNDk4QzIxNzEuOTYyLDg3Mi42NDQgMjE3Mi4xMjUsODcxLjk5MiAyMTcyLjEyNSw4NzEuNTQ1QzIxNzEuOTYyLDg3MS4wNTcgMjE3MS43OTksODcwLjgxMiAyMTcxLjYzNiw4NzAuODEyQzIxNzEuOTYyLDg3MC4yODQgMjE3Mi4xMjUsODY5Ljg3NyAyMTcyLjEyNSw4NjkuNTkyTDIxNzEuODgsODY4LjYxNUwyMTcyLjEyNSw4NjguMTI3TDIxNzEuNjM2LDg2Ni45MDZDMjE3MS43NTgsODY2LjI1NSAyMTcxLjkyMSw4NjUuOTMgMjE3Mi4xMjUsODY1LjkzTDIxNzEuODgsODY0Ljk1M0wyMTcyLjEyNSw4NjIuNTEyQzIxNzEuOTYyLDg2Mi4wMjMgMjE3MS43OTksODYxLjc3OSAyMTcxLjYzNiw4NjEuNzc5TDIxNzEuODgsODU4Ljg1TDIxNzEuODgsODU1LjY3NkMyMTcxLjg4LDg1NS4xMDYgMjE3MS45NjIsODU0LjM3NCAyMTcyLjEyNSw4NTMuNDc4QzIxNzIuMDAyLDg1Mi44MjcgMjE3MS44NCw4NTIuNTAyIDIxNzEuNjM2LDg1Mi41MDJMMjE3Mi4xMjUsODUxLjUyNUMyMTcxLjc5OSw4NTAuOTk2IDIxNzEuNjM2LDg1MC41MDggMjE3MS42MzYsODUwLjA2MUwyMTcxLjYzNiw4NDkuODE2TDIxNzIuMTI1LDg0OC4xMDdMMjE3MS42MzYsODQ3LjEzMUMyMTcxLjg4LDg0Ny4xMzEgMjE3Mi4zNjksODQ2LjM5OCAyMTczLjEwMSw4NDQuOTM0TDIxNzMuNTg5LDg0NC45MzRMMjE3NC44MSw4NDUuMTc4QzIxNzUuNDYxLDg0NS4wNTYgMjE3NS43ODcsODQ0Ljg5MyAyMTc1Ljc4Nyw4NDQuNjg5WiIgc3R5bGU9ImZpbGw6cmdiKDEyOCwxMjgsMTI4KTtmaWxsLXJ1bGU6bm9uemVybzsiLz4KICAgICAgICA8L2c+CiAgICA8L2c+Cjwvc3ZnPgo=";
  }
  registerPluginIcon() {
    (0, import_obsidian.addIcon)(
      "concept-indexer-icon",
      '<?xml version="1.0" encoding="UTF-8" standalone="no"?>\n<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">\n<svg width="100%" height="100%" viewBox="0 0 277 220" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xml:space="preserve" xmlns:affinity="https://www.affinity.studio/" style="fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2;">\n    <g transform="matrix(1,0,0,1,-877.386878,-766.033052)">\n        <g transform="matrix(5.332193,0,0,5.332193,-5177.57925,-4346.838028)">\n            <path d="M1170.108,999.777C1169.93,999.85 1169.722,999.918 1169.483,999.983L1167.861,999.635C1167.244,999.713 1166.935,999.828 1166.935,999.983C1166.684,999.828 1166.452,999.751 1166.24,999.751C1166.163,999.751 1166.124,999.79 1166.124,999.867L1165.661,999.635C1165.198,999.693 1164.966,999.771 1164.966,999.867L1164.734,999.751L1164.619,999.751C1164.233,999.771 1164.04,999.848 1164.04,999.983C1163.789,999.828 1163.557,999.751 1163.345,999.751C1163.267,999.751 1163.229,999.79 1163.229,999.867C1162.843,999.713 1162.534,999.635 1162.302,999.635L1161.839,999.867L1160.797,999.751L1160.218,999.867L1159.523,999.751C1159.291,999.828 1159.175,999.906 1159.175,999.983L1158.944,999.867L1157.901,999.867C1157.824,999.867 1157.786,999.906 1157.786,999.983C1157.535,999.828 1157.303,999.751 1157.091,999.751L1156.975,999.751C1156.898,999.751 1156.859,999.79 1156.859,999.867L1156.627,999.751C1156.376,999.751 1156.183,999.79 1156.048,999.867L1155.353,999.751L1154.659,999.751C1154.485,999.751 1154.33,999.79 1154.195,999.867C1154.06,999.79 1153.906,999.751 1153.732,999.751L1153.153,999.751C1153.076,999.751 1153.037,999.79 1153.037,999.867C1152.883,999.79 1152.767,999.751 1152.69,999.751C1152.439,999.751 1151.782,999.713 1150.721,999.635L1150.721,999.751L1150.489,999.635C1149.968,999.713 1149.698,999.828 1149.678,999.983C1149.428,999.828 1149.196,999.751 1148.984,999.751L1147.941,999.751C1147.864,999.751 1147.825,999.79 1147.825,999.867C1147.671,999.79 1147.324,999.713 1146.783,999.635C1146.107,999.713 1145.528,999.751 1145.046,999.751L1144.698,999.751C1144.621,999.751 1144.583,999.79 1144.583,999.867C1144.447,999.79 1143.984,999.713 1143.193,999.635C1142.729,999.751 1142.498,999.867 1142.498,999.983L1141.687,999.867L1140.529,999.867L1140.297,999.983C1140.297,999.925 1140.182,999.809 1139.95,999.635C1139.757,999.751 1139.332,999.867 1138.676,999.983L1138.097,999.635L1137.981,999.635C1137.672,999.79 1137.518,999.906 1137.518,999.983C1137.267,999.828 1137.035,999.751 1136.823,999.751L1136.823,999.867L1136.591,999.751L1136.244,999.751L1136.012,999.867C1135.781,999.52 1135.665,999.249 1135.665,999.056C1135.742,998.091 1135.781,997.512 1135.781,997.319C1135.781,996.933 1135.703,996.74 1135.549,996.74C1135.703,996.431 1135.781,996.161 1135.781,995.929L1135.665,995.929L1135.781,995.698C1135.781,995.427 1135.742,995.08 1135.665,994.655L1135.781,993.845C1135.703,993.111 1135.665,992.378 1135.665,991.644L1135.665,991.528C1135.665,991.451 1135.626,991.413 1135.549,991.413C1135.703,991.162 1135.781,990.969 1135.781,990.833C1135.626,990.583 1135.549,990.389 1135.549,990.254L1135.665,988.633L1135.549,988.633C1135.703,988.382 1135.781,988.15 1135.781,987.938L1135.781,986.896C1135.781,986.51 1135.703,986.317 1135.549,986.317L1135.665,986.085C1135.665,985.815 1135.626,985.467 1135.549,985.043C1135.781,984.637 1135.896,984.251 1135.896,983.885C1135.896,983.807 1135.858,983.769 1135.781,983.769L1135.896,983.537L1135.896,983.19C1135.742,982.881 1135.626,982.726 1135.549,982.726L1135.665,982.495L1135.665,982.147C1135.665,982.07 1135.626,982.031 1135.549,982.031C1135.781,981.53 1135.896,981.182 1135.896,980.989L1135.896,980.873C1135.742,980.564 1135.626,980.41 1135.549,980.41C1135.703,980.159 1135.781,979.927 1135.781,979.715L1135.781,979.252C1135.781,978.982 1135.742,978.634 1135.665,978.21C1135.742,978.094 1135.781,977.862 1135.781,977.515L1135.665,977.515L1135.781,977.283L1135.781,977.167C1135.781,976.627 1135.703,976.356 1135.549,976.356C1135.703,975.97 1135.819,975.777 1135.896,975.777L1135.781,975.546L1135.781,974.735C1135.781,974.658 1135.703,974.349 1135.549,973.809C1135.607,973.345 1135.723,973.114 1135.896,973.114C1135.742,972.728 1135.626,972.535 1135.549,972.535C1135.703,972.129 1135.781,971.82 1135.781,971.608C1135.703,971.376 1135.626,971.261 1135.549,971.261C1135.703,971.01 1135.781,970.817 1135.781,970.682L1135.665,970.218L1135.781,969.987L1135.549,969.408C1135.607,969.099 1135.684,968.944 1135.781,968.944L1135.665,968.481L1135.781,967.323C1135.703,967.091 1135.626,966.975 1135.549,966.975L1135.665,965.586L1135.665,964.08C1135.665,963.81 1135.703,963.462 1135.781,963.038C1135.723,962.729 1135.645,962.574 1135.549,962.574L1135.781,962.111C1135.626,961.86 1135.549,961.629 1135.549,961.416L1135.549,961.3L1135.781,960.49L1135.549,960.026C1135.665,960.026 1135.896,959.679 1136.244,958.984L1136.475,958.984L1137.055,959.1C1137.363,959.042 1137.518,958.965 1137.518,958.868C1137.885,959.023 1138.348,959.1 1138.908,959.1C1139.004,959.1 1139.39,959.061 1140.066,958.984C1140.375,959.042 1140.529,959.119 1140.529,959.216C1141.069,959.139 1141.417,959.061 1141.571,958.984L1142.382,959.1C1142.575,959.1 1142.884,959.061 1143.309,958.984C1143.714,959.061 1144.1,959.1 1144.467,959.1C1145.084,959.1 1145.393,959.023 1145.393,958.868C1145.683,959.023 1146.03,959.1 1146.436,959.1L1146.667,958.984L1146.899,959.1C1147.208,959.042 1147.362,958.965 1147.362,958.868L1147.941,958.984L1148.404,958.984C1148.791,958.984 1149.37,959.023 1150.142,959.1L1150.142,958.984L1150.373,959.1C1150.759,959.1 1150.952,959.023 1150.952,958.868C1151.416,959.023 1151.995,959.1 1152.69,959.1C1152.921,959.023 1153.037,958.946 1153.037,958.868C1153.288,959.023 1153.52,959.1 1153.732,959.1L1153.848,959.1L1154.543,958.984C1154.678,959.061 1154.871,959.1 1155.122,959.1L1155.585,958.868C1156.241,958.946 1156.782,958.984 1157.206,958.984C1157.284,958.984 1157.322,958.946 1157.322,958.868C1157.631,959.023 1158.056,959.1 1158.596,959.1L1159.06,959.1C1159.137,959.1 1159.175,959.061 1159.175,958.984L1159.407,959.1L1160.449,959.1C1160.835,959.1 1161.028,959.023 1161.028,958.868L1161.492,959.1C1162.109,959.042 1162.418,958.965 1162.418,958.868C1162.766,959.023 1163.152,959.1 1163.576,959.1L1163.576,958.984L1163.808,959.1L1164.155,959.1C1164.233,959.1 1164.271,959.061 1164.271,958.984L1164.503,959.1L1165.082,959.1C1165.468,959.1 1165.661,959.023 1165.661,958.868C1165.912,959.023 1166.144,959.1 1166.356,959.1L1166.703,959.1C1167.089,959.1 1167.282,959.023 1167.282,958.868C1168.286,959.042 1168.788,959.158 1168.788,959.216C1169.174,959.061 1169.367,958.946 1169.367,958.868L1169.599,958.984L1169.946,958.984C1170.023,958.984 1170.062,958.946 1170.062,958.868C1170.144,958.868 1170.247,958.924 1170.372,959.036L1170.398,958.984L1170.629,958.984L1171.208,959.1C1171.517,959.042 1171.672,958.965 1171.672,958.868C1172.038,959.023 1172.675,959.061 1173.583,958.984C1173.969,958.984 1174.548,959.023 1175.32,959.1L1175.32,958.984L1175.552,959.1C1175.938,959.1 1176.131,959.023 1176.131,958.868C1176.594,959.023 1177.173,959.1 1177.868,959.1C1178.099,959.023 1178.215,958.946 1178.215,958.868C1178.466,959.023 1178.698,959.1 1178.91,959.1L1179.026,959.1L1179.721,958.984C1179.856,959.061 1180.049,959.1 1180.3,959.1L1180.763,958.868C1181.42,958.946 1181.96,958.984 1182.385,958.984C1182.462,958.984 1182.5,958.946 1182.5,958.868C1182.809,959.042 1183.234,959.129 1183.774,959.129L1184.238,959.129C1184.933,959.129 1185.28,959.158 1185.28,959.216C1185.666,959.061 1185.859,958.946 1185.859,958.868L1186.091,958.984L1186.438,958.984C1186.515,958.984 1186.554,958.946 1186.554,958.868C1186.747,958.868 1187.056,959.177 1187.481,959.795C1187.326,960.046 1187.249,960.239 1187.249,960.374C1187.326,960.606 1187.403,960.721 1187.481,960.721C1187.249,961.107 1187.133,961.416 1187.133,961.648C1187.152,961.957 1187.23,962.111 1187.365,962.111C1187.21,962.362 1187.133,962.594 1187.133,962.806C1187.133,963.192 1187.21,963.385 1187.365,963.385C1187.21,963.617 1187.133,963.887 1187.133,964.196C1187.152,964.814 1187.23,965.122 1187.365,965.122L1187.249,965.354L1187.249,965.701C1187.249,965.779 1187.288,965.817 1187.365,965.817L1187.133,966.628C1187.365,967.014 1187.481,967.4 1187.481,967.786C1187.481,968.018 1187.365,968.558 1187.133,969.408L1187.133,969.523C1187.133,969.601 1187.172,969.639 1187.249,969.639C1187.172,969.794 1187.133,969.909 1187.133,969.987C1187.307,970.836 1187.423,971.261 1187.481,971.261L1187.133,971.84C1187.249,972.766 1187.365,973.229 1187.481,973.229C1187.326,973.616 1187.249,973.924 1187.249,974.156C1187.249,974.195 1187.326,974.619 1187.481,975.43C1187.326,975.681 1187.249,975.874 1187.249,976.009C1187.403,976.26 1187.481,976.492 1187.481,976.704C1187.249,977.437 1187.133,977.901 1187.133,978.094L1187.249,978.094L1187.133,978.325L1187.133,978.557C1187.152,979.001 1187.268,979.426 1187.481,979.831C1187.326,980.14 1187.249,980.564 1187.249,981.105L1187.249,982.031C1187.249,982.109 1187.288,982.147 1187.365,982.147L1187.249,982.379L1187.249,982.495C1187.268,982.881 1187.345,983.074 1187.481,983.074L1187.365,983.305L1187.365,984.116C1187.365,984.193 1187.403,984.232 1187.481,984.232L1187.249,984.695L1187.365,985.274C1187.21,986.432 1187.133,987.282 1187.133,987.822L1187.249,987.822L1187.133,988.054C1187.191,988.363 1187.268,988.517 1187.365,988.517C1187.21,988.768 1187.133,989 1187.133,989.212C1187.288,989.598 1187.403,989.791 1187.481,989.791C1187.326,990.042 1187.249,990.274 1187.249,990.486L1187.249,991.181C1187.249,991.258 1187.288,991.297 1187.365,991.297L1187.249,991.528L1187.249,992.107C1187.249,992.185 1187.288,992.223 1187.365,992.223L1187.249,992.455C1187.288,993.304 1187.365,993.729 1187.481,993.729L1187.365,993.96L1187.365,994.54C1187.365,994.617 1187.403,994.655 1187.481,994.655C1187.326,994.906 1187.249,995.099 1187.249,995.234C1187.403,995.485 1187.481,995.717 1187.481,995.929C1187.481,996.084 1187.365,996.354 1187.133,996.74C1187.23,997.281 1187.345,997.551 1187.481,997.551L1187.133,998.593C1187.191,998.902 1187.268,999.056 1187.365,999.056C1187.365,999.423 1186.901,999.732 1185.975,999.983L1184.122,999.867L1183.08,999.867C1183.002,999.867 1182.964,999.906 1182.964,999.983C1182.713,999.828 1182.481,999.751 1182.269,999.751L1182.153,999.751C1182.076,999.751 1182.037,999.79 1182.037,999.867L1181.806,999.751C1181.555,999.751 1181.362,999.79 1181.226,999.867L1180.532,999.751L1179.837,999.751C1179.663,999.751 1179.509,999.79 1179.373,999.867C1179.238,999.79 1179.084,999.751 1178.91,999.751L1178.331,999.751C1178.254,999.751 1178.215,999.79 1178.215,999.867C1178.061,999.79 1177.945,999.751 1177.868,999.751C1177.617,999.751 1176.961,999.713 1175.899,999.635L1175.899,999.751L1175.667,999.635C1175.146,999.713 1174.876,999.828 1174.857,999.983C1174.606,999.828 1174.374,999.751 1174.162,999.751L1172.135,999.635C1171.826,999.79 1171.672,999.906 1171.672,999.983C1171.421,999.828 1171.189,999.751 1170.977,999.751L1170.977,999.867L1170.745,999.751L1170.398,999.751L1170.166,999.867L1170.108,999.777ZM1155.817,991.644L1155.817,991.876C1155.817,991.953 1155.855,991.992 1155.932,991.992L1155.817,992.223C1155.855,993.073 1155.932,993.497 1156.048,993.497L1155.932,993.729L1155.932,994.308C1155.932,994.385 1155.971,994.424 1156.048,994.424C1155.894,994.675 1155.817,994.868 1155.817,995.003C1155.971,995.254 1156.048,995.485 1156.048,995.698C1155.817,996.257 1155.701,996.566 1155.701,996.624C1155.855,997.087 1156.164,997.319 1156.627,997.319L1156.743,997.319C1156.859,997.126 1157.786,996.933 1159.523,996.74C1160.16,996.74 1160.893,996.47 1161.723,995.929C1162.418,995.929 1162.766,995.814 1162.766,995.582C1162.766,995.215 1163.383,994.906 1164.619,994.655L1166.124,992.339L1166.124,992.223L1165.545,990.486C1165.275,990.332 1164.966,989.984 1164.619,989.444L1163.113,988.749C1162.573,988.826 1162.264,988.865 1162.187,988.865C1161.511,988.787 1161.086,988.749 1160.913,988.749C1160.7,988.749 1160.314,989.096 1159.754,989.791C1158.442,990.486 1157.322,990.833 1156.396,990.833C1156.01,990.833 1155.817,991.104 1155.817,991.644ZM1149.447,962.343L1148.752,962.227C1148.501,962.536 1147.536,962.922 1145.857,963.385C1145.857,963.482 1145.586,963.675 1145.046,963.964L1144.351,963.848C1143.984,964.717 1143.058,965.605 1141.571,966.512C1141.571,967.053 1141.417,967.323 1141.108,967.323C1140.819,967.323 1140.626,967.979 1140.529,969.292C1140.259,969.292 1140.027,969.755 1139.834,970.682L1139.718,970.682L1139.834,972.071L1139.834,972.535C1139.834,972.94 1139.757,973.751 1139.602,974.967C1139.757,974.986 1139.834,975.063 1139.834,975.198L1139.834,976.241C1139.834,976.646 1139.796,977.302 1139.718,978.21L1139.95,978.325L1139.834,979.136L1139.834,979.368C1139.834,979.445 1139.873,979.484 1139.95,979.484L1139.834,979.715L1139.834,980.41L1139.95,980.989C1139.796,981.008 1139.718,981.086 1139.718,981.221C1139.718,981.491 1139.757,981.838 1139.834,982.263C1139.757,982.765 1139.718,983.267 1139.718,983.769C1139.873,984.271 1139.95,984.618 1139.95,984.811L1139.95,985.158C1139.95,985.66 1139.911,986.162 1139.834,986.664L1139.95,987.243C1139.873,987.649 1139.834,988.035 1139.834,988.401L1139.95,988.401L1139.834,988.633L1139.834,989.096C1139.969,989.231 1140.162,989.656 1140.413,990.37C1140.876,990.814 1141.108,991.355 1141.108,991.992C1141.591,992.378 1141.938,992.571 1142.15,992.571C1142.15,992.918 1142.575,993.381 1143.424,993.96L1143.772,993.96L1143.772,994.54L1145.162,995.234C1145.162,995.543 1145.47,995.698 1146.088,995.698L1149.215,996.624C1149.331,996.624 1149.717,996.817 1150.373,997.203L1150.837,997.203L1151.184,996.972L1151.416,996.972C1151.667,997.203 1151.86,997.319 1151.995,997.319L1152.805,997.087C1152.805,996.817 1152.767,996.47 1152.69,996.045L1152.805,995.234C1152.728,994.501 1152.69,993.767 1152.69,993.034L1152.69,992.918C1152.69,992.841 1152.651,992.802 1152.574,992.802C1152.728,992.551 1152.805,992.358 1152.805,992.223C1152.651,991.972 1152.574,991.741 1152.574,991.528L1152.574,990.949C1151.879,990.853 1151.261,990.621 1150.721,990.254C1150.296,990.332 1149.949,990.37 1149.678,990.37L1149.563,990.37C1148.868,989.366 1148.443,988.865 1148.289,988.865C1147.903,988.459 1147.517,987.687 1147.13,986.548C1147.362,986.162 1147.478,985.853 1147.478,985.622L1147.362,984.927L1147.594,984.464C1147.517,983.691 1147.401,983.228 1147.246,983.074L1147.246,982.842L1147.478,982.495L1147.478,981.916C1147.478,981.838 1147.439,981.8 1147.362,981.8L1147.478,981.568L1147.478,980.989C1147.478,980.912 1147.439,980.873 1147.362,980.873C1147.517,980.622 1147.594,980.391 1147.594,980.178L1147.594,980.063C1147.439,979.831 1147.324,979.561 1147.246,979.252C1147.324,978.248 1147.362,977.437 1147.362,976.82L1147.362,976.241C1147.362,976.163 1147.439,975.855 1147.594,975.314L1147.594,975.198C1147.594,975.044 1147.478,974.967 1147.246,974.967L1147.594,973.809C1147.594,973.635 1147.555,973.48 1147.478,973.345C1147.555,973.21 1147.594,973.056 1147.594,972.882L1147.594,972.766C1147.362,972.515 1147.246,972.322 1147.246,972.187C1147.401,971.936 1147.478,971.705 1147.478,971.492L1147.478,971.376C1147.478,971.299 1147.439,971.261 1147.362,971.261C1147.362,970.604 1147.912,970.025 1149.012,969.523C1149.012,968.906 1149.312,968.597 1149.91,968.597L1150.721,968.713C1150.721,968.442 1151.145,968.211 1151.995,968.018L1152.574,968.134L1152.69,967.323L1152.69,965.47C1152.69,965.2 1152.728,964.852 1152.805,964.427C1152.748,964.119 1152.67,963.964 1152.574,963.964L1152.805,963.501C1152.651,963.25 1152.574,963.018 1152.574,962.806L1152.574,962.69C1152.574,962.478 1152.651,962.246 1152.805,961.995L1151.068,961.648L1150.837,961.648C1150.605,961.822 1150.142,962.053 1149.447,962.343ZM1155.701,962.343C1155.72,962.883 1155.797,963.154 1155.932,963.154C1155.778,963.385 1155.701,963.655 1155.701,963.964C1155.72,964.582 1155.797,964.891 1155.932,964.891L1155.817,965.122L1155.817,965.47C1155.817,965.547 1155.855,965.586 1155.932,965.586L1155.701,966.396C1155.932,966.782 1156.048,967.168 1156.048,967.555L1156.048,968.134L1156.859,968.249L1157.67,968.134C1157.67,968.249 1157.786,968.365 1158.017,968.481L1158.596,968.481C1158.596,968.848 1159.253,969.272 1160.565,969.755L1161.492,970.334L1162.65,970.334C1164.58,969.774 1165.545,969.079 1165.545,968.249C1165.796,968.249 1165.951,967.67 1166.008,966.512C1165.854,966.512 1165.777,966.435 1165.777,966.281L1165.893,965.586C1165.622,965.2 1164.503,964.505 1162.534,963.501C1162.534,963.289 1161.607,962.941 1159.754,962.459C1159.117,961.995 1157.959,961.764 1156.28,961.764C1156.068,961.822 1155.875,962.015 1155.701,962.343ZM1178.621,961.532C1178.196,961.455 1177.887,961.416 1177.694,961.416C1177.694,961.706 1177.192,961.899 1176.189,961.995C1176.189,962.362 1175.802,962.748 1175.03,963.154L1174.683,965.701L1174.799,966.165C1174.722,966.474 1174.683,966.744 1174.683,966.975C1174.76,967.207 1174.837,967.323 1174.915,967.323C1174.683,967.709 1174.567,968.018 1174.567,968.249C1174.799,968.983 1174.915,969.485 1174.915,969.755C1174.76,970.045 1174.683,970.353 1174.683,970.682L1174.683,972.419L1174.915,972.766L1174.915,973.229L1174.683,973.577L1174.683,974.04L1174.799,974.735C1174.644,974.986 1174.567,975.218 1174.567,975.43L1174.915,975.893L1174.567,977.283C1174.567,977.457 1174.683,977.688 1174.915,977.978L1174.915,978.094C1174.683,978.383 1174.567,978.654 1174.567,978.904L1174.799,979.252C1174.722,979.677 1174.683,979.985 1174.683,980.178C1174.837,980.429 1174.915,980.661 1174.915,980.873C1174.799,980.873 1174.683,980.989 1174.567,981.221C1174.567,981.761 1174.683,982.186 1174.915,982.495L1174.915,983.19C1174.915,983.248 1174.837,984.02 1174.683,985.506C1174.76,985.738 1174.837,985.853 1174.915,985.853C1174.76,986.703 1174.683,987.32 1174.683,987.706C1174.837,987.957 1174.915,988.189 1174.915,988.401L1174.915,989.328C1174.741,989.54 1174.625,989.926 1174.567,990.486C1174.644,991.258 1174.799,991.837 1175.03,992.223C1174.799,992.571 1174.683,992.802 1174.683,992.918C1174.683,995.138 1175.609,996.451 1177.462,996.856L1178.505,997.087C1178.64,997.087 1178.833,997.01 1179.084,996.856C1179.142,996.856 1179.373,996.894 1179.779,996.972L1180.358,996.856C1180.628,996.856 1181.043,996.827 1181.603,996.769C1182.163,996.711 1182.52,995.968 1182.674,994.54C1182.597,993.806 1182.558,993.073 1182.558,992.339L1182.558,992.223C1182.558,992.146 1182.52,992.107 1182.443,992.107C1182.597,991.856 1182.674,991.663 1182.674,991.528C1182.539,991.316 1182.423,990.814 1182.327,990.023C1182.404,989.714 1182.443,989.444 1182.443,989.212C1182.443,989.077 1182.365,988.884 1182.211,988.633C1182.307,986.625 1182.423,985.622 1182.558,985.622L1182.443,984.811L1182.443,981.684C1182.443,981.607 1182.404,981.568 1182.327,981.568C1182.327,981.491 1182.365,981.452 1182.443,981.452C1182.443,981.317 1182.404,980.854 1182.327,980.063C1182.327,979.947 1182.365,979.406 1182.443,978.441L1182.327,978.21C1182.404,978.055 1182.443,977.939 1182.443,977.862C1182.443,977.804 1182.404,977.573 1182.327,977.167C1182.481,976.916 1182.558,976.685 1182.558,976.472C1182.558,976.086 1182.481,975.893 1182.327,975.893L1182.443,974.735L1182.443,973.693C1182.443,973.307 1182.365,973.114 1182.211,973.114C1182.365,972.457 1182.443,971.878 1182.443,971.376L1182.327,971.376L1182.443,971.145L1182.443,970.102C1182.443,970.025 1182.404,969.987 1182.327,969.987L1182.443,969.755L1182.443,969.292C1182.443,969.215 1182.404,969.176 1182.327,969.176L1182.443,968.944C1182.443,968.809 1182.404,968.346 1182.327,967.555C1182.327,967.497 1182.365,967.265 1182.443,966.86L1182.327,966.396L1182.443,965.817L1182.327,965.354L1182.443,964.891C1182.443,964.041 1182.211,963.462 1181.748,963.154C1180.686,961.918 1179.798,961.3 1179.084,961.3L1178.968,961.3L1178.621,961.532Z" style="fill:rgb(128,128,128);"/>\n        </g>\n    </g>\n</svg>'
    );
  }
  async updateSettings(settings) {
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
  getMasterFolderName() {
    return this.data.settings.masterFolder.trim() || DEFAULT_MASTER_FOLDER_NAME;
  }
  getGlobalIndexFileName() {
    const value = this.data.settings.globalIndexFileName.trim() || DEFAULT_GLOBAL_INDEX_FILE_NAME;
    return value.toLowerCase().endsWith(".md") ? value : `${value}.md`;
  }
  isMasterFolderPath(path) {
    const masterFolder = this.getMasterFolderName();
    return path === masterFolder || path.endsWith(`/${masterFolder}`);
  }
  isIgnoredPath(path) {
    const normalized = path.replace(/\\/g, "/");
    return this.data.settings.ignoredFolders.some(
      (folder) => {
        const clean = folder.trim().replace(/^\/+|\/+$/g, "");
        if (!clean) {
          return false;
        }
        return normalized === clean || normalized.startsWith(
          `${clean}/`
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
  captureActiveMarkdownView() {
    const view = this.app.workspace.getActiveViewOfType(
      import_obsidian.MarkdownView
    );
    if (view) {
      this.lastMarkdownView = view;
    }
  }
  getEditorSelection() {
    var _a, _b;
    const activeView = this.app.workspace.getActiveViewOfType(
      import_obsidian.MarkdownView
    );
    if (activeView) {
      this.lastMarkdownView = activeView;
    }
    return (_b = (_a = this.lastMarkdownView) == null ? void 0 : _a.editor.getSelection().trim()) != null ? _b : "";
  }
  async activateView() {
    const leaf = this.getOrCreateRightLeaf();
    await leaf.setViewState({
      type: VIEW_TYPE_CONCEPT_INDEXER,
      active: true
    });
    await this.app.workspace.revealLeaf(leaf);
  }
  getOrCreateRightLeaf() {
    const existingLeaves = this.app.workspace.getLeavesOfType(
      VIEW_TYPE_CONCEPT_INDEXER
    );
    if (existingLeaves.length > 0) {
      return existingLeaves[0];
    }
    const leaf = this.app.workspace.getRightLeaf(false);
    if (!leaf) {
      throw new Error(
        "Could not create the right sidebar pane."
      );
    }
    return leaf;
  }
  isMasterPage(path) {
    const masterFolder = this.getMasterFolderName();
    return path.startsWith(`${masterFolder}/`) || path.includes(`/${masterFolder}/`);
  }
  async getExistingMasterPageCandidates() {
    const indexBase = this.getGlobalIndexFileName().replace(/\.md$/i, "");
    const files = this.app.vault.getMarkdownFiles().filter(
      (file) => this.isMasterPage(file.path) && file.basename !== indexBase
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
    return candidates.filter(
      (candidate) => candidate !== null
    ).sort(
      (a, b) => a.scope.localeCompare(b.scope) || a.concept.localeCompare(
        b.concept,
        void 0,
        { sensitivity: "base" }
      )
    );
  }
  async generateCrossReferenceIndex(masterPaths) {
    try {
      const plan = await this.calculateCrossReferencePlan(masterPaths);
      const existing = this.app.vault.getAbstractFileByPath(
        plan.crossPath
      );
      if (existing instanceof import_obsidian.TFile) {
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
      new import_obsidian.Notice(this.t("crossReferencesCreated"));
    } catch (error) {
      new import_obsidian.Notice(
        `${this.t("crossReferenceSearchFailed")} ${error instanceof Error ? error.message : ""}`
      );
    }
  }
  async previewCrossReferenceIndex(masterPaths) {
    return this.calculateCrossReferencePlan(masterPaths);
  }
  async previewMergedMasterIndexes(masterPaths) {
    const files = masterPaths.map((path) => this.app.vault.getAbstractFileByPath(path)).filter((file) => file instanceof import_obsidian.TFile);
    if (files.length < 2) {
      throw new Error(this.t("mergeAtLeastTwo"));
    }
    const mergedByKey = /* @__PURE__ */ new Map();
    for (const file of files) {
      const content2 = await this.app.vault.read(file);
      const referencesContent = content2.split(/^## Cross references[ \t]*$/m)[0];
      const sections2 = this.mergeMasterSections(
        "",
        this.extractMasterSections(referencesContent)
      );
      for (const section of sections2) {
        const key = this.getMasterSectionKey(section);
        if (!key) {
          continue;
        }
        const existingSection = mergedByKey.get(key);
        mergedByKey.set(
          key,
          existingSection ? this.mergeMasterSection(existingSection, section) : section
        );
      }
    }
    const sections = Array.from(mergedByKey.values());
    const referenceCount = sections.reduce(
      (total, section) => total + section.split("\n").filter(
        (line) => /^[-*]\s+\[\[/.test(line)
      ).length,
      0
    );
    const content = `# ${this.t("mergeNamePlaceholder")}

## References

${sections.join("\n\n") || "_No references found._"}
`;
    return {
      sections,
      content,
      documentCount: sections.length,
      referenceCount
    };
  }
  async generateMergedMasterIndex(masterPaths, name, folder) {
    const plan = await this.previewMergedMasterIndexes(masterPaths);
    const cleanName = name.replace(/[\\/:*?"<>|]/g, "-").replace(/\s+/g, " ").trim();
    const cleanFolder = folder.replace(/\\/g, "/").replace(/^\/+|\/+$/g, "");
    if (!cleanName || !cleanFolder) {
      throw new Error(this.t("mergeAtLeastTwo"));
    }
    const outputFolder = this.isMasterFolderPath(cleanFolder) ? cleanFolder : `${this.getMasterFolderName()}/${cleanFolder}`;
    const basePath = `${outputFolder}/${cleanName}.md`;
    let outputPath = basePath;
    let suffix = 2;
    while (this.app.vault.getAbstractFileByPath(outputPath)) {
      outputPath = `${outputFolder}/${cleanName} (${suffix}).md`;
      suffix++;
    }
    await this.ensureFolder(outputFolder);
    const content = `# ${cleanName}

## References

${plan.sections.join("\n\n") || "_No references found._"}
`;
    await this.app.vault.create(outputPath, content);
  }
  async calculateCrossReferencePlan(masterPaths) {
    const files = masterPaths.map(
      (path) => this.app.vault.getAbstractFileByPath(path)
    ).filter((file) => file instanceof import_obsidian.TFile);
    if (files.length < 2) {
      throw new Error(this.t("selectAtLeastTwo"));
    }
    const scope = this.getParentFolder(files[0].path);
    if (files.some(
      (file) => this.getParentFolder(file.path) !== scope
    )) {
      throw new Error(this.t("crossReferenceScopeMismatch"));
    }
    const concepts = files.map((file) => file.basename).sort(
      (a, b) => a.localeCompare(
        b,
        void 0,
        { sensitivity: "base" }
      )
    );
    const crossName = concepts.join(" + ");
    const crossPath = `${scope ? `${scope}/` : ""}${crossName}.md`;
    const masterData = await Promise.all(
      files.map(
        (file) => this.readCrossReferenceMasterData(file)
      )
    );
    const commonDocuments = Array.from(
      masterData[0].documents.keys()
    ).filter(
      (path) => masterData.every(
        (data) => data.documents.has(path)
      )
    ).sort((a, b) => a.localeCompare(b));
    const commonBlocks = commonDocuments.flatMap(
      (path) => {
        var _a, _b;
        const firstBlocks = (_b = (_a = masterData[0].documents.get(path)) == null ? void 0 : _a.blocks) != null ? _b : /* @__PURE__ */ new Map();
        return Array.from(firstBlocks.keys()).filter(
          (link) => masterData.every(
            (data) => {
              var _a2;
              return (_a2 = data.documents.get(path)) == null ? void 0 : _a2.blocks.has(link);
            }
          )
        ).map((link) => {
          var _a2, _b2;
          return {
            link,
            label: (_b2 = (_a2 = masterData[0].documents.get(path)) == null ? void 0 : _a2.blocks.get(link)) != null ? _b2 : link
          };
        });
      }
    );
    const documents = commonDocuments.map((path) => {
      var _a, _b, _c;
      const label = (_c = (_b = (_a = masterData[0].documents.get(path)) == null ? void 0 : _a.label) != null ? _b : path.split("/").pop()) != null ? _c : path;
      return { path, label };
    });
    const blocks = commonBlocks.map(
      (block) => ({
        path: block.link,
        label: block.label
      })
    );
    const documentLines = documents.map(
      (document) => `- [[${document.path}|${document.label}]]`
    );
    const blockLines = blocks.map(
      (block) => `- [[${block.path}|${block.label}]]`
    );
    const content = `# ${crossName}

## ${this.t("documentsRelated")}

${documentLines.join("\n") || "_None._"}

## ${this.t("blocksRelated")}

${blockLines.join("\n") || "_None._"}
`;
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
  async readCrossReferenceMasterData(file) {
    var _a, _b;
    const lines = (await this.app.vault.read(file)).split("\n");
    const documents = /* @__PURE__ */ new Map();
    let currentDocument = null;
    for (const line of lines) {
      const documentMatch = line.match(
        /^###\s+\[\[([^|\]]+)(?:\|([^\]]+))?\]\]/
      );
      if (documentMatch) {
        currentDocument = {
          label: (_a = documentMatch[2]) != null ? _a : documentMatch[1],
          blocks: /* @__PURE__ */ new Map()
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
        const blockKey = `${blockMatch[1]}#^${blockMatch[2]}` + blockMatch[3];
        currentDocument.blocks.set(
          blockKey,
          (_b = referenceMatch[2]) != null ? _b : target
        );
      }
    }
    return { documents };
  }
  async searchConcept(concept, folders, onProgress) {
    if (this.isConceptBlacklisted(concept)) {
      return [];
    }
    let markdownFiles = this.app.vault.getMarkdownFiles().filter(
      (file) => !this.isMasterPage(file.path) && !this.isIgnoredPath(file.path)
    );
    if (folders) {
      markdownFiles = markdownFiles.filter(
        (file) => folders.some(
          (folder) => file.path.startsWith(
            `${folder}/`
          )
        )
      );
    }
    const results = [];
    let current = 0;
    onProgress == null ? void 0 : onProgress({
      phase: "Searching...",
      current: 0,
      total: markdownFiles.length
    });
    for (const file of markdownFiles) {
      const content = await this.app.vault.cachedRead(
        file
      );
      const occurrences = this.countOccurrences(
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
      onProgress == null ? void 0 : onProgress({
        phase: "Searching...",
        current,
        total: markdownFiles.length
      });
    }
    results.sort(
      (a, b) => b.occurrences - a.occurrences
    );
    return results;
  }
  async processConcept(concept, groups, options, masterPageName, onProgress) {
    var _a, _b;
    const summary = {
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
    const hashtag = this.normalizeHashtag(concept);
    const masterTargets = /* @__PURE__ */ new Map();
    const effectiveMasterPageName = options.createMaster ? masterPageName : concept;
    for (const group of groups) {
      if (options.createMaster) {
        const masterPath = this.getMasterPagePath(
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
    const modifiedFiles = /* @__PURE__ */ new Set();
    const processFiles = groups.flatMap(
      (group) => group.results
    );
    let processedFiles = 0;
    onProgress == null ? void 0 : onProgress({
      phase: "Processing files...",
      current: 0,
      total: processFiles.length
    });
    for (const group of groups) {
      const masterPath = (_b = (_a = masterTargets.get(group.name)) == null ? void 0 : _a.path) != null ? _b : this.getMasterPagePath(
        effectiveMasterPageName,
        group,
        groups.length
      );
      for (const result of group.results) {
        const file = result.file;
        if (this.isMasterPage(file.path)) {
          continue;
        }
        const original = await this.app.vault.read(file);
        let updated = original;
        let fileChanged = false;
        const changeEntries = [];
        if (options.createLinks) {
          const replacement = this.replaceConceptSafely(
            updated,
            concept,
            this.makeWikilinkTarget(
              masterPath,
              concept
            )
          );
          updated = replacement.text;
          if (replacement.count > 0) {
            summary.wikilinksCreated += replacement.count;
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
          const hashtagResult = this.addHashtagIfMissing(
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
        onProgress == null ? void 0 : onProgress({
          phase: "Processing files...",
          current: processedFiles,
          total: processFiles.length
        });
      }
    }
    summary.filesModified = modifiedFiles.size;
    if (options.createMaster) {
      const indexFolders = /* @__PURE__ */ new Set();
      const masterTargetList = Array.from(masterTargets.values());
      let masterCurrent = 0;
      onProgress == null ? void 0 : onProgress({
        phase: "Updating master pages...",
        current: 0,
        total: masterTargetList.length
      });
      for (const target of masterTargetList) {
        const status = await this.createOrUpdateMasterPage(
          concept,
          target.group,
          target.path,
          options.masterUpdateMode,
          changeLog,
          (progress) => onProgress == null ? void 0 : onProgress(progress)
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
        onProgress == null ? void 0 : onProgress({
          phase: "Updating master pages...",
          current: masterCurrent,
          total: masterTargetList.length
        });
      }
      const indexFolderList = Array.from(indexFolders);
      let indexCurrent = 0;
      onProgress == null ? void 0 : onProgress({
        phase: "Updating global index...",
        current: 0,
        total: indexFolderList.length
      });
      for (const folderPath of indexFolderList) {
        const indexStatus = await this.createOrUpdateGlobalIndex(
          folderPath
        );
        if (indexStatus === "created") {
          summary.globalIndexesCreated++;
        } else {
          summary.globalIndexesUpdated++;
        }
        indexCurrent++;
        onProgress == null ? void 0 : onProgress({
          phase: "Updating global index...",
          current: indexCurrent,
          total: indexFolderList.length
        });
      }
    }
    return summary;
  }
  getParentFolder(path) {
    const slashIndex = path.lastIndexOf("/");
    if (slashIndex === -1) {
      return "";
    }
    return path.substring(0, slashIndex);
  }
  async createOrUpdateGlobalIndex(folderPath) {
    var _a, _b;
    await this.ensureFolder(folderPath);
    const prefix = folderPath ? `${folderPath}/` : "";
    const indexPath = `${prefix}${this.getGlobalIndexFileName()}`;
    const masterFiles = this.app.vault.getMarkdownFiles().filter((file) => {
      if (file.path === indexPath) {
        return false;
      }
      const parent = this.getParentFolder(file.path);
      return parent === folderPath;
    });
    const entries = [];
    for (const file of masterFiles) {
      const content2 = await this.app.vault.read(file);
      const headingMatch = content2.match(/^#\s+(.+)$/m);
      const concept = ((_a = headingMatch == null ? void 0 : headingMatch[1]) == null ? void 0 : _a.trim()) || file.basename;
      const notes = ((_b = content2.match(/^### \[\[/gm)) != null ? _b : []).length;
      entries.push({
        concept,
        path: file.path.replace(/\.md$/i, ""),
        notes
      });
    }
    entries.sort(
      (a, b) => a.concept.localeCompare(
        b.concept,
        void 0,
        { sensitivity: "base" }
      )
    );
    const lines = entries.map(
      (entry) => `- [[${entry.path}|${entry.concept}]] \u2014 ${entry.notes} ${entry.notes === 1 ? "note" : "notes"}`
    );
    const content = `# Concept Index

## Concepts

${lines.join("\n") || "_No concepts indexed._"}
`;
    const existing = this.app.vault.getAbstractFileByPath(
      indexPath
    );
    if (existing instanceof import_obsidian.TFile) {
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
  async openCurrentMasterPage(concept, groups, masterPageName = concept) {
    if (!concept || groups.length === 0) {
      new import_obsidian.Notice(this.t("searchFirst"));
      return;
    }
    if (groups.length > 1) {
      new import_obsidian.Notice(
        this.t("multipleMasters")
      );
      return;
    }
    const masterPath = this.getMasterPagePath(
      masterPageName,
      groups[0],
      groups.length
    );
    const file = this.app.vault.getAbstractFileByPath(
      masterPath
    );
    if (!(file instanceof import_obsidian.TFile)) {
      new import_obsidian.Notice(
        this.t("masterMissing")
      );
      return;
    }
    await this.app.workspace.getLeaf(false).openFile(file);
  }
  async openCurrentGlobalIndex(concept, groups) {
    if (!concept || groups.length === 0) {
      new import_obsidian.Notice(this.t("searchFirst"));
      return;
    }
    if (groups.length > 1) {
      new import_obsidian.Notice(
        this.t("multipleIndexes")
      );
      return;
    }
    const masterPath = this.getMasterPagePath(
      concept,
      groups[0],
      groups.length
    );
    const folderPath = this.getParentFolder(
      masterPath
    );
    const prefix = folderPath ? `${folderPath}/` : "";
    const indexPath = `${prefix}${this.getGlobalIndexFileName()}`;
    const file = this.app.vault.getAbstractFileByPath(
      indexPath
    );
    if (!(file instanceof import_obsidian.TFile)) {
      new import_obsidian.Notice(
        this.t("indexMissing")
      );
      return;
    }
    await this.app.workspace.getLeaf(false).openFile(file);
  }
  getMasterPagePath(concept, group, totalGroups) {
    const safeName = this.sanitizeFileName(concept);
    return `${this.getMasterFolderName()}/${safeName}.md`;
  }
  makeWikilinkTarget(masterPath, displayText) {
    const withoutExtension = masterPath.replace(/\.md$/i, "");
    return `[[${withoutExtension}|${displayText}]]`;
  }
  replaceConceptSafely(text, concept, wikilink) {
    const regex = this.createConceptRegex(concept);
    const lines = text.split("\n");
    const protectedContent = this.getProtectedContent(lines);
    let count = 0;
    const changes = [];
    const output = lines.map((line, index) => {
      var _a, _b, _c;
      if (protectedContent.protectedLines.has(index)) {
        return line;
      }
      const protectedRanges = [
        ...(_a = protectedContent.rangesByLine.get(index)) != null ? _a : [],
        ...(_b = protectedContent.hashtagRangesByLine.get(index)) != null ? _b : []
      ];
      let lastIndex = 0;
      let rebuilt = "";
      for (const match of line.matchAll(regex)) {
        const start = (_c = match.index) != null ? _c : 0;
        const end = start + match[0].length;
        if (protectedRanges.some(
          (range) => start >= range.start && end <= range.end
        )) {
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
  isConceptBlacklisted(concept) {
    const normalizedConcept = concept.trim().toLocaleLowerCase();
    if (!normalizedConcept) {
      return false;
    }
    return this.data.settings.blacklistedConcepts.some(
      (item) => item.trim().toLocaleLowerCase() === normalizedConcept
    );
  }
  getProtectedContent(lines) {
    var _a, _b, _c, _d;
    const protectedLines = /* @__PURE__ */ new Set();
    const rangesByLine = /* @__PURE__ */ new Map();
    const hashtagRangesByLine = /* @__PURE__ */ new Map();
    const excludedConceptRangesByLine = /* @__PURE__ */ new Map();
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
      const fenceMatch = trimmed.match(/^(`{3,}|~{3,})/);
      if (inFence) {
        protectedLines.add(index);
        if (fenceMatch && fenceMatch[1][0] === fenceCharacter && fenceMatch[1].length >= fenceLength) {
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
      if (/^<!doctype\s+html\b/i.test(trimmed) || /^<html(?:\s|>)/i.test(trimmed)) {
        let htmlStart = index;
        let htmlEnd = index;
        while (htmlEnd < lines.length) {
          const possibleHtmlStart = lines[htmlEnd].trim();
          if (htmlEnd > index && /^<!doctype\s+html\b/i.test(
            possibleHtmlStart
          ) || htmlEnd > index && /^<html(?:\s|>)/i.test(
            possibleHtmlStart
          )) {
            htmlStart = htmlEnd;
          }
          if (/<\/html\s*>/i.test(lines[htmlEnd])) {
            break;
          }
          htmlEnd++;
        }
        if (htmlEnd < lines.length) {
          for (let htmlIndex = htmlStart; htmlIndex <= htmlEnd; htmlIndex++) {
            protectedLines.add(htmlIndex);
          }
          index = htmlEnd;
          continue;
        }
      }
      const ranges = [];
      const patterns = [
        /\[\[[^\]]*?\]\]/g,
        /(`+)(.*?)\1/g,
        /\[[^\]]*?\]\([^)]+?\)/g
      ];
      for (const pattern of patterns) {
        for (const match of line.matchAll(pattern)) {
          const start = (_a = match.index) != null ? _a : 0;
          ranges.push({
            start,
            end: start + match[0].length
          });
        }
      }
      if (ranges.length > 0) {
        rangesByLine.set(index, ranges);
      }
      const hashtagRanges = [];
      const hashtagPattern = /(^|\s)#[A-Za-z0-9_-]+(?=\s|$)/g;
      for (const match of line.matchAll(hashtagPattern)) {
        const prefixLength = (_c = (_b = match[1]) == null ? void 0 : _b.length) != null ? _c : 0;
        const start = ((_d = match.index) != null ? _d : 0) + prefixLength;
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
      const excludedConceptRanges = this.getConceptExcludedRanges(line);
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
  getConceptExcludedRanges(line) {
    var _a, _b, _c, _d, _e;
    const ranges = [];
    for (const match of line.matchAll(/(`+)(.*?)\1/g)) {
      const start = (_a = match.index) != null ? _a : 0;
      ranges.push({
        start,
        end: start + match[0].length
      });
    }
    for (const match of line.matchAll(
      /(^|\s)#[A-Za-z0-9_-]+(?=\s|$)/g
    )) {
      const prefixLength = (_c = (_b = match[1]) == null ? void 0 : _b.length) != null ? _c : 0;
      const start = ((_d = match.index) != null ? _d : 0) + prefixLength;
      ranges.push({
        start,
        end: start + match[0].length - prefixLength
      });
    }
    for (const match of line.matchAll(/\[\[([^\]]+)\]\]/g)) {
      const start = (_e = match.index) != null ? _e : 0;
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
  isRangeProtected(start, end, ranges) {
    return ranges.some(
      (range) => start >= range.start && end <= range.end
    );
  }
  hasUnprotectedMatch(line, regex, ranges) {
    var _a;
    regex.lastIndex = 0;
    for (const match of line.matchAll(regex)) {
      const start = (_a = match.index) != null ? _a : 0;
      const end = start + match[0].length;
      if (!this.isRangeProtected(start, end, ranges)) {
        return true;
      }
    }
    return false;
  }
  addHashtagIfMissing(text, hashtag) {
    var _a;
    if (!hashtag) {
      return {
        text,
        added: false,
        changes: []
      };
    }
    const lines = text.split("\n");
    let contentStart = 0;
    if (((_a = lines[0]) == null ? void 0 : _a.trim()) === "---") {
      for (let index = 1; index < lines.length; index++) {
        if (lines[index].trim() === "---") {
          contentStart = index + 1;
          break;
        }
      }
    }
    const isManagedTagLine = (line) => {
      const tokens = line.trim().split(/\s+/);
      if (tokens.length === 0 || !line.trim()) {
        return false;
      }
      return tokens.every(
        (token) => /^#[A-Za-z0-9_-]+$/.test(token) || /^\^(?:citag|ci)-[A-Za-z0-9-]+$/i.test(token)
      );
    };
    const managedLines = [];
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
    const tags = [];
    const tagKeys = /* @__PURE__ */ new Set();
    const blockIds = [];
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
    const remainingContentStart = contentStart - managedLines.filter(
      (index) => index < contentStart
    ).length;
    while (remainingContentStart < remainingLines.length && remainingLines[remainingContentStart].trim() === "") {
      remainingLines.splice(remainingContentStart, 1);
    }
    const before = remainingLines.slice(0, remainingContentStart);
    const after = remainingLines.slice(remainingContentStart);
    const output = [
      ...before,
      ...tagLine ? [tagLine] : [],
      ...after.length > 0 ? ["", ...after] : []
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
  async createOrUpdateMasterPage(concept, group, masterPath, updateMode, changeLog, onProgress) {
    const folderPath = masterPath.substring(
      0,
      masterPath.lastIndexOf("/")
    );
    await this.ensureFolder(folderPath);
    const freshResults = await this.searchConcept(
      concept,
      group.folders
    );
    const sections = [];
    const sourceResults = freshResults.filter(
      (result) => result.file.path !== masterPath && !this.isMasterPage(result.file.path)
    );
    let sourceCurrent = 0;
    onProgress == null ? void 0 : onProgress({
      phase: "Updating master pages...",
      current: 0,
      total: sourceResults.length
    });
    for (const result of freshResults) {
      if (result.file.path === masterPath || this.isMasterPage(result.file.path)) {
        continue;
      }
      onProgress == null ? void 0 : onProgress({
        phase: "Updating master pages...",
        current: sourceCurrent + 1,
        total: sourceResults.length,
        filePath: result.file.path
      });
      const references = await this.ensureReferenceTargets(
        result.file,
        concept,
        masterPath,
        changeLog
      );
      const fileTarget = result.file.path.replace(
        /\.md$/i,
        ""
      );
      const sectionLines = [
        `### [[${fileTarget}|${result.file.basename}]] \u2014 ${result.occurrences} ${result.occurrences === 1 ? "occurrence" : "occurrences"}`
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
      onProgress == null ? void 0 : onProgress({
        phase: "Updating master pages...",
        current: sourceCurrent,
        total: sourceResults.length,
        filePath: result.file.path
      });
    }
    const existing = this.app.vault.getAbstractFileByPath(
      masterPath
    );
    let outputSections = sections;
    if (updateMode === "expand" && existing instanceof import_obsidian.TFile) {
      const existingContent = await this.app.vault.read(existing);
      outputSections = this.mergeMasterSections(
        existingContent,
        sections
      );
    }
    let content = `# ${concept}

## References

${outputSections.join("\n\n") || "_No references found._"}
`;
    if (existing instanceof import_obsidian.TFile) {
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
  preserveCrossReferenceSection(existingContent, generatedContent) {
    const lines = existingContent.split("\n");
    const headingIndex = lines.findIndex(
      (line) => line.trim() === "## Cross references"
    );
    if (headingIndex === -1) {
      return generatedContent;
    }
    const nextHeading = lines.findIndex(
      (line, index) => index > headingIndex && /^##\s+/.test(line)
    );
    const section = lines.slice(
      headingIndex,
      nextHeading === -1 ? lines.length : nextHeading
    ).join("\n").trim();
    const generatedLines = generatedContent.trimEnd().split("\n");
    const titleIndex = generatedLines.findIndex(
      (line) => /^#\s+/.test(line)
    );
    if (titleIndex === -1) {
      return `${generatedContent.trimEnd()}

${section}
`;
    }
    let insertAt = titleIndex + 1;
    while (insertAt < generatedLines.length && generatedLines[insertAt].trim() === "") {
      insertAt++;
    }
    generatedLines.splice(
      insertAt,
      0,
      "",
      ...section.split("\n"),
      ""
    );
    return `${generatedLines.join("\n")}
`;
  }
  async addCrossReferenceToMaster(file, crossTarget, crossName) {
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
          `${content}${suffix}
## Cross references

${linkLine}
`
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
      (line, index) => index > headingIndex && /^##\s+/.test(line)
    );
    const sectionEnd = nextHeading === -1 ? lines.length : nextHeading;
    if (lines.slice(headingIndex, sectionEnd).some((line) => line.includes(`[[${crossTarget}|`))) {
      return;
    }
    const updatedLines = [...lines];
    let insertAt = sectionEnd;
    while (insertAt > headingIndex && updatedLines[insertAt - 1].trim() === "") {
      insertAt--;
    }
    updatedLines.splice(insertAt, 0, linkLine, "");
    await this.app.vault.modify(
      file,
      updatedLines.join("\n")
    );
  }
  mergeMasterSections(existingContent, currentSections) {
    var _a;
    const existingSections = this.extractMasterSections(existingContent);
    const currentByKey = /* @__PURE__ */ new Map();
    for (const section of currentSections) {
      const key = this.getMasterSectionKey(section);
      if (key) {
        const existingSection = currentByKey.get(key);
        currentByKey.set(
          key,
          existingSection ? this.mergeMasterSection(existingSection, section) : this.mergeMasterSection("", section)
        );
      }
    }
    const merged = [];
    const seenKeys = /* @__PURE__ */ new Set();
    for (const existingSection of existingSections) {
      const key = this.getMasterSectionKey(existingSection);
      const currentSection = key ? currentByKey.get(key) : void 0;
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
      const key = this.getMasterSectionKey(currentSection);
      if (!key || !seenKeys.has(key)) {
        merged.push(
          key ? (_a = currentByKey.get(key)) != null ? _a : currentSection : currentSection
        );
        if (key) {
          seenKeys.add(key);
        }
      }
    }
    return merged;
  }
  extractMasterSections(content) {
    const referencesHeading = content.indexOf("## References");
    if (referencesHeading === -1) {
      return [];
    }
    const body = content.slice(
      referencesHeading + "## References".length
    ).trim();
    if (!body || body === "_No references found._") {
      return [];
    }
    return body.split(/\n{2,}(?=###\s+\[\[)/).filter(
      (section) => /^###\s+\[\[/.test(section)
    );
  }
  getMasterSectionKey(section) {
    var _a, _b;
    return (_b = (_a = section.match(
      /^###\s+\[\[([^|\]]+)/
    )) == null ? void 0 : _a[1]) != null ? _b : "";
  }
  mergeMasterSection(existingSection, currentSection) {
    const currentLines = currentSection.split("\n");
    const mergedLines = [currentLines[0]];
    const seenReferenceLinks = /* @__PURE__ */ new Set();
    const appendReferenceBlocks = (section) => {
      var _a;
      const lines = section.split("\n");
      for (let index = 1; index < lines.length; index++) {
        const referenceMatch = lines[index].match(
          /^-\s+\[\[([^|\]]+)/
        );
        if (!referenceMatch) {
          continue;
        }
        const link = referenceMatch[1];
        const excerpt = index + 1 < lines.length && /^\s+>/.test(lines[index + 1]) ? lines[index + 1] : void 0;
        if (seenReferenceLinks.has(link)) {
          if (excerpt) {
            const existingIndex = mergedLines.findIndex(
              (line) => {
                var _a2;
                return ((_a2 = line.match(/^[-*]\s+\[\[([^|\]]+)/)) == null ? void 0 : _a2[1]) === link;
              }
            );
            if (existingIndex >= 0 && !/^\s+>/.test(
              (_a = mergedLines[existingIndex + 1]) != null ? _a : ""
            )) {
              mergedLines.splice(existingIndex + 1, 0, excerpt);
            }
          }
          continue;
        }
        seenReferenceLinks.add(link);
        mergedLines.push(lines[index]);
        if (excerpt) {
          mergedLines.push(excerpt);
          index++;
        }
      }
    };
    appendReferenceBlocks(existingSection);
    appendReferenceBlocks(currentSection);
    return mergedLines.join("\n");
  }
  async ensureReferenceTargets(file, concept, masterPath, changeLog) {
    var _a, _b;
    const original = await this.app.vault.read(file);
    const lines = original.split("\n");
    const conceptRegex = this.createConceptRegex(concept);
    const protectedContent = this.getProtectedContent(lines);
    let changed = false;
    const changeEntries = [];
    const references = [];
    const seenLinks = /* @__PURE__ */ new Set();
    for (let index = 0; index < lines.length; index++) {
      const line = lines[index];
      if (protectedContent.protectedLines.has(index)) {
        continue;
      }
      const protectedRanges = (_a = protectedContent.excludedConceptRangesByLine.get(index)) != null ? _a : [];
      if (!this.hasUnprotectedMatch(
        line,
        conceptRegex,
        protectedRanges
      )) {
        continue;
      }
      const headingMatch = line.match(/^(#{1,6})\s+(.+?)\s*$/);
      if (headingMatch) {
        const heading = headingMatch[2].replace(/\s+#+\s*$/, "").trim();
        const target2 = `${file.path.replace(/\.md$/i, "")}#${heading}`;
        if (!seenLinks.has(target2)) {
          seenLinks.add(target2);
          references.push({
            label: heading,
            link: target2,
            excerpt: this.makeExcerpt(
              this.getParagraphText(
                lines,
                index
              )
            )
          });
        }
        continue;
      }
      if (this.isLikelyTableLine(line)) {
        const headingTarget = this.findNearestHeadingTarget(
          lines,
          index,
          file
        );
        if (headingTarget && !seenLinks.has(
          headingTarget.link
        )) {
          seenLinks.add(
            headingTarget.link
          );
          references.push({
            ...headingTarget,
            excerpt: this.makeExcerpt(
              this.getParagraphText(
                lines,
                index
              )
            )
          });
        }
        continue;
      }
      const existingIdMatch = line.match(
        /\s+\^([A-Za-z0-9-]+)\s*$/
      );
      let blockId = (_b = existingIdMatch == null ? void 0 : existingIdMatch[1]) != null ? _b : "";
      let created = false;
      if (!blockId) {
        blockId = this.makeStableBlockId(
          file.path,
          line,
          index
        );
        lines[index] = `${line.replace(/\s+$/, "")} ^${blockId}`;
        changed = true;
        created = true;
      }
      if (created || /^(?:citag-|ci-)/i.test(blockId)) {
        const content = `^${blockId}`;
        const wasCreatedByPlugin = created || changeLog.entries.some(
          (entry) => entry.type === "identifier" && entry.document === file.path && entry.content === content && entry.created
        );
        changeEntries.push({
          type: "identifier",
          document: file.path,
          content,
          masterPages: [masterPath],
          created: wasCreatedByPlugin
        });
      }
      const target = `${file.path.replace(/\.md$/i, "")}#^${blockId}`;
      if (!seenLinks.has(target)) {
        seenLinks.add(target);
        references.push({
          label: `Block ${references.length + 1}`,
          link: target,
          excerpt: this.makeExcerpt(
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
  getParagraphText(lines, lineIndex) {
    let start = lineIndex;
    let end = lineIndex;
    while (start > 0 && lines[start - 1].trim() !== "" && !this.isStructuralBoundary(
      lines[start - 1]
    )) {
      start--;
    }
    while (end < lines.length - 1 && lines[end + 1].trim() !== "" && !this.isStructuralBoundary(
      lines[end + 1]
    )) {
      end++;
    }
    return lines.slice(start, end + 1).join(" ").replace(/\s+/g, " ").trim();
  }
  isStructuralBoundary(line) {
    const trimmed = line.trim();
    return /^#{1,6}\s+/.test(trimmed) || /^(```+|~~~+)/.test(trimmed) || this.isLikelyTableLine(line);
  }
  makeExcerpt(text, maxLength = 160) {
    const cleaned = text.replace(
      /\[\[[^|\]]+\|([^\]]+)\]\]/g,
      "$1"
    ).replace(
      /\[\[([^\]]+)\]\]/g,
      "$1"
    ).replace(
      /\[([^\]]+)\]\([^)]+\)/g,
      "$1"
    ).replace(
      /\s+\^[A-Za-z0-9-]+\s*$/g,
      ""
    ).replace(
      /[*_~`>#-]+/g,
      " "
    ).replace(/\s+/g, " ").trim();
    if (cleaned.length <= maxLength) {
      return cleaned;
    }
    return cleaned.slice(0, maxLength).trimEnd() + "\u2026";
  }
  findNearestHeadingTarget(lines, fromIndex, file) {
    for (let index = fromIndex - 1; index >= 0; index--) {
      const match = lines[index].match(
        /^(#{1,6})\s+(.+?)\s*$/
      );
      if (!match) {
        continue;
      }
      const heading = match[2].replace(/\s+#+\s*$/, "").trim();
      return {
        label: heading,
        link: `${file.path.replace(/\.md$/i, "")}#${heading}`
      };
    }
    return null;
  }
  isLikelyTableLine(line) {
    const trimmed = line.trim();
    return trimmed.startsWith("|") && trimmed.endsWith("|");
  }
  makeStableBlockId(filePath, line, lineIndex) {
    const source = `${filePath}|${line.trim()}|${lineIndex}`;
    let hash = 2166136261;
    for (let index = 0; index < source.length; index++) {
      hash ^= source.charCodeAt(index);
      hash = Math.imul(
        hash,
        16777619
      );
    }
    return "citag-" + (hash >>> 0).toString(36);
  }
  async ensureFolder(path) {
    if (!path) {
      return;
    }
    const parts = path.split("/");
    let current = "";
    for (const part of parts) {
      current = current ? `${current}/${part}` : part;
      if (!this.app.vault.getAbstractFileByPath(
        current
      )) {
        await this.app.vault.createFolder(
          current
        );
      }
    }
  }
  normalizeHashtag(concept) {
    return concept.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }
  sanitizeFileName(concept) {
    const sanitized = concept.replace(/[\\/:*?"<>|]/g, "-").replace(/\s+/g, " ").trim();
    return sanitized || "Untitled concept";
  }
  escapeRegex(value) {
    return value.replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    );
  }
  createConceptRegex(concept) {
    const escapedConcept = this.escapeRegex(concept);
    const conceptBoundary = "[\\p{L}\\p{M}\\p{N}_]";
    return new RegExp(
      `(?<!${conceptBoundary})${escapedConcept}(?!${conceptBoundary})`,
      "giu"
    );
  }
  countOccurrences(text, concept) {
    var _a, _b;
    const regex = this.createConceptRegex(concept);
    const lines = text.split("\n");
    const protectedContent = this.getProtectedContent(lines);
    let count = 0;
    for (let index = 0; index < lines.length; index++) {
      if (protectedContent.protectedLines.has(index)) {
        continue;
      }
      const excludedConceptRanges = (_a = protectedContent.excludedConceptRangesByLine.get(index)) != null ? _a : [];
      for (const match of lines[index].matchAll(regex)) {
        const start = (_b = match.index) != null ? _b : 0;
        const end = start + match[0].length;
        if (!this.isRangeProtected(
          start,
          end,
          excludedConceptRanges
        )) {
          count++;
        }
      }
    }
    return count;
  }
  onunload() {
    console.log("Concept Indexer unloaded");
  }
};
