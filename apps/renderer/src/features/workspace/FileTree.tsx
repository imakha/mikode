import { useEffect, useState } from 'react';
import type { FileEntry } from '@mikode/shared';
import { formatWorkspaceError } from '../../stores/workspace';

interface FileTreeProps {
  entries: FileEntry[];
  selectedFile: string | null;
  onSelect: (path: string) => void;
  onError: (message: string) => void;
}

interface TreeRowProps {
  entry: FileEntry;
  depth: number;
  expanded: Set<string>;
  childrenByPath: Record<string, FileEntry[]>;
  selectedFile: string | null;
  onSelect: (path: string) => void;
  onToggle: (entry: FileEntry) => void;
}

function TreeRow({
  entry,
  depth,
  expanded,
  childrenByPath,
  selectedFile,
  onSelect,
  onToggle,
}: TreeRowProps) {
  const open = expanded.has(entry.path);
  const childEntries = childrenByPath[entry.path] ?? [];

  return (
    <div>
      <button
        type="button"
        data-path={entry.path}
        aria-expanded={entry.isDirectory ? open : undefined}
        onClick={() => (entry.isDirectory ? onToggle(entry) : onSelect(entry.path))}
        className={`flex w-full items-center gap-1.5 rounded px-2 py-1 text-left text-xs transition-colors ${
          selectedFile === entry.path
            ? 'bg-panel-muted text-foreground'
            : 'text-muted hover:bg-panel-muted hover:text-foreground'
        }`}
        style={{ paddingLeft: 8 + depth * 14 }}
        title={entry.path}
      >
        <span className="w-3 shrink-0 text-[10px] text-muted" aria-hidden="true">
          {entry.isDirectory ? (open ? '▾' : '▸') : ''}
        </span>
        <span className="truncate">{entry.name}</span>
      </button>

      {entry.isDirectory &&
        open &&
        childEntries.map((child) => (
          <TreeRow
            key={child.path}
            entry={child}
            depth={depth + 1}
            expanded={expanded}
            childrenByPath={childrenByPath}
            selectedFile={selectedFile}
            onSelect={onSelect}
            onToggle={onToggle}
          />
        ))}
    </div>
  );
}

export function FileTree({ entries, selectedFile, onSelect, onError }: FileTreeProps) {
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [childrenByPath, setChildrenByPath] = useState<Record<string, FileEntry[]>>({});

  useEffect(() => {
    setExpanded(new Set());
    setChildrenByPath({});
  }, [entries]);

  const onToggle = async (entry: FileEntry) => {
    const next = new Set(expanded);
    if (next.has(entry.path)) {
      next.delete(entry.path);
      setExpanded(next);
      return;
    }

    if (!childrenByPath[entry.path]) {
      try {
        const result = await window.mikode.workspace.list(entry.path);
        setChildrenByPath((prev) => ({ ...prev, [entry.path]: result }));
      } catch (error) {
        onError(formatWorkspaceError(error));
        return;
      }
    }

    next.add(entry.path);
    setExpanded(next);
  };

  return (
    <div data-testid="file-tree" role="tree" className="min-h-0">
      {entries.map((entry) => (
        <TreeRow
          key={entry.path}
          entry={entry}
          depth={0}
          expanded={expanded}
          childrenByPath={childrenByPath}
          selectedFile={selectedFile}
          onSelect={onSelect}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
}
