'use client';

import React, { useState, useEffect, useRef } from 'react';
import { List, LayoutGrid, Tag, Filter, X } from 'lucide-react';
import { Toolbar } from '@yesbpo/ui';

interface FilterBarProps {
  campaigns: string[];
  tags: string[];
  onFilterChange: (filters: { search: string; campaign: string; tags: string }) => void;
  viewMode?: 'grid' | 'list';
  onViewModeChange?: (mode: 'grid' | 'list') => void;
  onCreateClick?: () => void;
  showTagsFilter?: boolean;
  showCampaignFilter?: boolean;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  campaigns,
  tags: availableTags,
  onFilterChange,
  viewMode = 'list',
  onViewModeChange,
  onCreateClick,
  showTagsFilter = true,
  showCampaignFilter = true,
}) => {
  const [search, setSearch] = useState('');
  const [selectedCampaign, setSelectedCampaign] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const [showTagsDropdown, setShowTagsDropdown] = useState(false);
  const [showCampaignsDropdown, setShowCampaignsDropdown] = useState(false);

  // Debounce search and filter changes
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    const timer = setTimeout(() => {
      onFilterChange({
        search,
        campaign: selectedCampaign,
        tags: selectedTags.join(','),
      });
    }, 500);

    return () => clearTimeout(timer);
  }, [search, selectedCampaign, selectedTags, onFilterChange]);

  const toggleTag = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const clearAll = () => {
    setSearch('');
    setSelectedCampaign('');
    setSelectedTags([]);
  };

  const hasActiveFilters = search || selectedCampaign || selectedTags.length > 0;

  // Filter buttons rendered in the actions slot of Toolbar
  const filterActions = (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--yes-space-2)', flexWrap: 'wrap' }}>
      {/* Tags filter */}
      {showTagsFilter && (
        <div style={{ position: 'relative' }}>
          <button
            type="button"
            onClick={() => {
              setShowTagsDropdown(!showTagsDropdown);
              setShowCampaignsDropdown(false);
            }}
            aria-expanded={showTagsDropdown}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'var(--yes-space-1)',
              height: 'var(--yes-size-height-sm)',
              padding: '0 var(--yes-space-3)',
              borderRadius: 'var(--yes-radius-btn)',
              border: selectedTags.length > 0
                ? '1px solid var(--yes-color-primary)'
                : '1px solid var(--yes-color-border)',
              background: 'var(--yes-color-surface)',
              fontFamily: 'var(--yes-font-sans)',
              fontSize: 'var(--yes-text-sm)',
              fontWeight: 600,
              color: selectedTags.length > 0
                ? 'var(--yes-color-primary)'
                : 'var(--yes-color-text)',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            <Tag size={14} />
            <span>Tags</span>
            {selectedTags.length > 0 && (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 16,
                  height: 16,
                  borderRadius: 'var(--yes-radius-badge)',
                  background: 'var(--yes-color-primary)',
                  color: 'var(--yes-primitive-white)',
                  fontSize: 'var(--yes-text-xs)',
                  fontWeight: 700,
                }}
              >
                {selectedTags.length}
              </span>
            )}
          </button>

          {showTagsDropdown && (
            <>
              <div
                style={{ position: 'fixed', inset: 0, zIndex: 40 }}
                onClick={() => setShowTagsDropdown(false)}
              />
              <div
                style={{
                  position: 'absolute',
                  right: 0,
                  top: 'calc(100% + 4px)',
                  zIndex: 50,
                  minWidth: 200,
                  background: 'var(--yes-color-surface)',
                  border: '1px solid var(--yes-color-border)',
                  borderRadius: 'var(--yes-radius-card)',
                  padding: 'var(--yes-space-2)',
                  boxShadow: 'var(--yes-shadow-md)',
                }}
              >
                <div
                  style={{
                    paddingBottom: 'var(--yes-space-1)',
                    marginBottom: 'var(--yes-space-1)',
                    fontSize: 'var(--yes-text-xs)',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: 'var(--yes-color-text-muted)',
                  }}
                >
                  Filtrar por Etiquetas
                </div>
                {availableTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    style={{
                      display: 'flex',
                      width: '100%',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: 'var(--yes-space-1-5) var(--yes-space-2)',
                      border: 'none',
                      background: 'transparent',
                      borderRadius: 'var(--yes-radius-btn)',
                      fontFamily: 'var(--yes-font-sans)',
                      fontSize: 'var(--yes-text-sm)',
                      color: 'var(--yes-color-text)',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    {tag}
                    {selectedTags.includes(tag) && (
                      <span style={{ color: 'var(--yes-color-primary)', fontSize: 'var(--yes-text-xs)' }}>✓</span>
                    )}
                  </button>
                ))}
                {selectedTags.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedTags([])}
                    style={{
                      display: 'block',
                      width: '100%',
                      padding: 'var(--yes-space-1-5) var(--yes-space-2)',
                      marginTop: 'var(--yes-space-1)',
                      borderTop: '1px solid var(--yes-color-border-faint)',
                      border: 'none',
                      background: 'transparent',
                      fontFamily: 'var(--yes-font-sans)',
                      fontSize: 'var(--yes-text-sm)',
                      fontWeight: 600,
                      color: 'var(--yes-color-primary)',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    Limpiar Etiquetas
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      )}

      {/* Campaign filter */}
      {showCampaignFilter && (
        <div style={{ position: 'relative' }}>
          <button
            type="button"
            onClick={() => {
              setShowCampaignsDropdown(!showCampaignsDropdown);
              setShowTagsDropdown(false);
            }}
            aria-expanded={showCampaignsDropdown}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'var(--yes-space-1)',
              height: 'var(--yes-size-height-sm)',
              padding: '0 var(--yes-space-3)',
              borderRadius: 'var(--yes-radius-btn)',
              border: selectedCampaign
                ? '1px solid var(--yes-color-primary)'
                : '1px solid var(--yes-color-border)',
              background: 'var(--yes-color-surface)',
              fontFamily: 'var(--yes-font-sans)',
              fontSize: 'var(--yes-text-sm)',
              fontWeight: 600,
              color: selectedCampaign
                ? 'var(--yes-color-primary)'
                : 'var(--yes-color-text)',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              maxWidth: 180,
            }}
          >
            <Filter size={14} />
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {selectedCampaign || 'Campaña'}
            </span>
          </button>

          {showCampaignsDropdown && (
            <>
              <div
                style={{ position: 'fixed', inset: 0, zIndex: 40 }}
                onClick={() => setShowCampaignsDropdown(false)}
              />
              <div
                style={{
                  position: 'absolute',
                  right: 0,
                  top: 'calc(100% + 4px)',
                  zIndex: 50,
                  minWidth: 240,
                  background: 'var(--yes-color-surface)',
                  border: '1px solid var(--yes-color-border)',
                  borderRadius: 'var(--yes-radius-card)',
                  padding: 'var(--yes-space-2)',
                  boxShadow: 'var(--yes-shadow-md)',
                }}
              >
                <div
                  style={{
                    paddingBottom: 'var(--yes-space-1)',
                    marginBottom: 'var(--yes-space-1)',
                    fontSize: 'var(--yes-text-xs)',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: 'var(--yes-color-text-muted)',
                  }}
                >
                  Filtrar por Campaña
                </div>
                {campaigns.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => {
                      setSelectedCampaign(selectedCampaign === c ? '' : c);
                      setShowCampaignsDropdown(false);
                    }}
                    style={{
                      display: 'flex',
                      width: '100%',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: 'var(--yes-space-1-5) var(--yes-space-2)',
                      border: 'none',
                      background: 'transparent',
                      borderRadius: 'var(--yes-radius-btn)',
                      fontFamily: 'var(--yes-font-sans)',
                      fontSize: 'var(--yes-text-sm)',
                      color: 'var(--yes-color-text)',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {c}
                    </span>
                    {selectedCampaign === c && (
                      <span style={{ color: 'var(--yes-color-primary)', fontSize: 'var(--yes-text-xs)', flexShrink: 0 }}>✓</span>
                    )}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* Clear all filters */}
      {hasActiveFilters && (
        <button
          type="button"
          onClick={clearAll}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 'var(--yes-space-1)',
            height: 'var(--yes-size-height-sm)',
            padding: '0 var(--yes-space-2)',
            borderRadius: 'var(--yes-radius-btn)',
            border: 'none',
            background: 'var(--yes-color-danger-subtle)',
            color: 'var(--yes-color-danger)',
            fontFamily: 'var(--yes-font-sans)',
            fontSize: 'var(--yes-text-xs)',
            fontWeight: 700,
            cursor: 'pointer',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
          }}
        >
          <X size={12} />
          Limpiar
        </button>
      )}

      {/* View mode toggle */}
      {onViewModeChange && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            borderRadius: 'var(--yes-radius-btn)',
            padding: 2,
            background: 'var(--yes-color-surface)',
            border: '1px solid var(--yes-color-border)',
          }}
        >
          <button
            type="button"
            onClick={() => onViewModeChange('list')}
            aria-label="Vista de lista"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 28,
              height: 28,
              borderRadius: 'var(--yes-radius-btn)',
              border: 'none',
              cursor: 'pointer',
              background: viewMode === 'list' ? 'var(--yes-color-primary)' : 'transparent',
              color: viewMode === 'list' ? 'var(--yes-primitive-white)' : 'var(--yes-color-text-muted)',
              transition: 'background 150ms, color 150ms',
            }}
          >
            <List size={14} />
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange('grid')}
            aria-label="Vista de cuadrícula"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 28,
              height: 28,
              borderRadius: 'var(--yes-radius-btn)',
              border: 'none',
              cursor: 'pointer',
              background: viewMode === 'grid' ? 'var(--yes-color-primary)' : 'transparent',
              color: viewMode === 'grid' ? 'var(--yes-primitive-white)' : 'var(--yes-color-text-muted)',
              transition: 'background 150ms, color 150ms',
            }}
          >
            <LayoutGrid size={14} />
          </button>
        </div>
      )}

      {/* Create button */}
      {onCreateClick && (
        <button
          type="button"
          onClick={onCreateClick}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 'var(--yes-space-1)',
            height: 'var(--yes-size-height-sm)',
            padding: '0 var(--yes-space-3)',
            borderRadius: 'var(--yes-radius-btn)',
            border: 'none',
            background: 'var(--yes-color-primary)',
            color: 'var(--yes-primitive-white)',
            fontFamily: 'var(--yes-font-sans)',
            fontSize: 'var(--yes-text-sm)',
            fontWeight: 600,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
          }}
        >
          <span style={{ fontSize: 'var(--yes-text-base)', lineHeight: 1 }}>+</span>
          <span>Crear</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="yes-link-root">
      <Toolbar
        value={search}
        onChange={setSearch}
        searchPlaceholder="Buscar enlaces, URLs, campañas..."
        actions={filterActions}
      />
    </div>
  );
};
