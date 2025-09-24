import { getRevisionFromDate, useTimelineItems } from "@powerhousedao/common";
import {
  DefaultEditorLoader,
  DocumentToolbar,
  RevisionHistory,
  type TimelineItem,
} from "@powerhousedao/design-system";
import {
  exportFile,
  useEditorModuleById,
  useEditorModulesForDocumentType,
  useSelectedDocument,
  useSelectedDrive,
  useDocumentById
} from "@powerhousedao/reactor-browser";
import { Suspense, useCallback, useState } from "react";
import { PHDocument } from "document-model";

/**
 * Document editor container that wraps individual document editors.
 * Handles document loading, toolbar, revision history, and dynamic editor loading.
 * Customize toolbar actions and editor context here.
 */
export const EditorContainer = (props: { handleClose: () => void, documentId: string }) => {
  console.log("EditorContainer", props);
  const { handleClose } = props;
  // UI state for revision history and timeline
  const [selectedTimelineItem, setSelectedTimelineItem] =
    useState<TimelineItem | null>(null);
  const [showRevisionHistory, setShowRevisionHistory] = useState(false);
  const [selectedDocument, dispatch] = useDocumentById(props.documentId);
  const [selectedDrive] = useSelectedDrive();
  // Timeline data for revision history
  const timelineItems = useTimelineItems(
    selectedDocument?.header.id,
    selectedDocument?.header.createdAtUtcIso,
    selectedDrive?.header.id,
  );
  const editorModules = useEditorModulesForDocumentType(
    selectedDocument?.header.documentType,
  );

  // Document export functionality - customize export behavior here
  const onExport = useCallback(async () => {
    if (selectedDocument) {
      await exportFile(selectedDocument);
    }
  }, [selectedDocument]);

  // Loading state component
  const loadingContent = (
    <div className="flex h-full flex-1 items-center justify-center">
      connect didn't find the editor type
    </div>
  );

  if (!selectedDocument) return loadingContent;

  // Dynamically load the appropriate editor component for this document type
  const EditorComponent = editorModules?.at(0)?.Component;
  if (!EditorComponent) return loadingContent;

  return showRevisionHistory ? (
    // Revision history view
    <RevisionHistory
      documentId={selectedDocument.header.id}
      documentTitle={selectedDocument.header.name}
      globalOperations={selectedDocument.operations.global}
      key={selectedDocument.header.id}
      localOperations={selectedDocument.operations.local}
      onClose={() => setShowRevisionHistory(false)}
    />
  ) : (
    // Main editor view
    <Suspense fallback={loadingContent}>
      {/* Document toolbar - customize available actions here */}
      <DocumentToolbar
        onClose={handleClose}
        onExport={onExport}
        onShowRevisionHistory={() => setShowRevisionHistory(true)}
        onSwitchboardLinkClick={() => {}} // Customize switchboard integration
        title={selectedDocument.header.name}
        timelineButtonVisible={editorModules?.at(0)?.config.timelineEnabled}
        timelineItems={timelineItems.data}
        onTimelineItemClick={setSelectedTimelineItem}
      />
      {/* Dynamic editor component based on document type */}
      <EditorComponent
        context={{
          readMode: !!selectedTimelineItem,
          selectedTimelineRevision: getRevisionFromDate(
            selectedTimelineItem?.startDate,
            selectedTimelineItem?.endDate,
            selectedDocument.operations.global,
          ),
        }}
        dispatch={dispatch}
        document={selectedDocument}
        error={console.error}
      />
    </Suspense>
  );
};
