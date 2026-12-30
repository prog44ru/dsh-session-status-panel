window.__ModuleLoader__.load({
  id: '@user44ru/dsh-session-status-panel',
  factory(require) {
    const React = require('react');
    const ReactDOM = require('react-dom');
    const h = React.createElement;
    const { useEffect, useMemo, useState } = React;

    const NS = 'sessionStatusPanel';
    const PIN_KEY = 'dsh-session-status-panel.pinned.v2';

    const en = {
      region: 'Sessions needing attention',
      title: 'Current sessions',
      'group.action': 'Needs action',
      'group.unread': 'Unread',
      'group.running': 'Running',
      'group.recent': 'Recent',
      pin: 'Pin panel',
      unpin: 'Unpin panel',
      'pending.approval': 'Approval',
      'pending.planReview': 'Plan review',
      'pending.question': 'Answer',
      'pending.other': 'Action',
      failed: 'Error',
      'time.now': 'now',
      'time.minutes': '{n}min',
      'time.hours': '{n}h',
      'time.days': '{n}d',
      'time.months': '{n}mo',
      'time.years': '{n}y',
    };

    const ru = {
      region: 'Сессии, требующие внимания',
      title: 'Текущие сессии',
      'group.action': 'Требуют действия',
      'group.unread': 'Не просмотрены',
      'group.running': 'Выполняются',
      'group.recent': 'Недавние',
      pin: 'Закрепить панель',
      unpin: 'Открепить панель',
      'pending.approval': 'Одобрение',
      'pending.planReview': 'Проверка плана',
      'pending.question': 'Ответ',
      'pending.other': 'Действие',
      failed: 'Ошибка',
      'time.now': 'только что',
      'time.minutes': '{n} мин',
      'time.hours': '{n} ч',
      'time.days': '{n} дн.',
      'time.months': '{n} мес.',
      'time.years': '{n} г.',
    };

    const CSS = [
      '.dsh-ssp-slot { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 6px; }',
      '.dsh-ssp-root { display: flex; flex-direction: column; gap: 6px; margin-inline: calc(-1 * (var(--dsh-sidebar-paint-inset, 3px) + 1px)); box-sizing: border-box; padding: 6px 0 2px; border-top: 1px solid var(--dsw-alias-border-l1); }',
      '.dsh-ssp-group { display: flex; flex-direction: column; gap: 2px; min-width: 0; }',
      '.dsh-ssp-group-header { display: flex; align-items: center; gap: 6px; padding: 2px var(--dsh-sidebar-row-padding, 12px); font-size: 12px; font-weight: 500; line-height: 20px; color: var(--dsw-alias-label-secondary); }',
      '.dsh-ssp-count { margin-left: auto; font-variant-numeric: tabular-nums; }',
      '.dsh-ssp-row { display: flex; align-items: center; gap: 0; width: 100%; min-width: 0; min-height: 32px; margin: 0; padding: 2px 8px; padding-inline-start: calc(var(--dsh-sidebar-row-padding, 12px) - var(--dsh-sidebar-paint-inset, 3px)); box-sizing: border-box; border: 0; border-inline: var(--dsh-sidebar-paint-inset, 3px) solid transparent; border-radius: var(--dsw-radius-md, 12px); background: transparent; background-clip: padding-box; color: var(--dsw-alias-label-primary); font: inherit; font-size: 14px; line-height: 20px; text-align: left; cursor: pointer; }',
      '@media (hover: hover) { .dsh-ssp-row:hover { background-color: var(--dsw-alias-interactive-bg-hover); } }',
      '.dsh-ssp-row:focus-visible { outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary))); outline-offset: -2px; }',
      '.dsh-ssp-row--current { background-color: var(--dsw-alias-interactive-bg-hover); }',
      '.dsh-ssp-leading { flex: none; width: 16px; height: 20px; display: inline-flex; align-items: center; justify-content: center; }',
      '.dsh-ssp-dot { flex: none; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }',
      '.dsh-ssp-dot--action { color: var(--dsw-alias-state-warn-primary); }',
      '.dsh-ssp-dot--unread { color: var(--dsw-alias-state-success-primary); }',
      '.dsh-ssp-dot--failed { color: var(--dsw-alias-state-error-primary); }',
      '.dsh-ssp-dot--recent { color: var(--dsw-alias-label-tertiary); }',
      '.dsh-ssp-spinner { position: relative; display: inline-block; flex: none; width: 14px; height: 14px; color: var(--dsw-alias-label-tertiary); --dsh-ssp-spin-stroke: 1.1667px; --dsh-ssp-spin-inset: 0.875px; }',
      '.dsh-ssp-spinner-track, .dsh-ssp-spinner-arc { position: absolute; box-sizing: border-box; border: var(--dsh-ssp-spin-stroke) solid currentColor; border-radius: 50%; }',
      '.dsh-ssp-spinner-track { inset: var(--dsh-ssp-spin-inset); opacity: 0.25; }',
      '.dsh-ssp-spinner-rotor { position: absolute; inset: 0; animation: dsh-ssp-spin-rotate 1.5s linear infinite; will-change: transform; }',
      '.dsh-ssp-spinner-clip { position: absolute; top: 0; width: 50%; height: 100%; overflow: hidden; }',
      '.dsh-ssp-spinner-clip[data-side="left"] { left: 0; }',
      '.dsh-ssp-spinner-clip[data-side="right"] { right: 0; }',
      '.dsh-ssp-spinner-arc { top: var(--dsh-ssp-spin-inset); width: calc(200% - 2 * var(--dsh-ssp-spin-inset)); height: calc(100% - 2 * var(--dsh-ssp-spin-inset)); forced-color-adjust: none; will-change: transform; }',
      '.dsh-ssp-spinner-clip[data-side="left"] .dsh-ssp-spinner-arc { left: var(--dsh-ssp-spin-inset); border-color: currentColor transparent transparent currentColor; transform: rotate(81deg); animation: dsh-ssp-spin-left 1.5s ease-in-out infinite; }',
      '.dsh-ssp-spinner-clip[data-side="right"] .dsh-ssp-spinner-arc { right: var(--dsh-ssp-spin-inset); border-color: currentColor currentColor transparent transparent; transform: rotate(-81deg); animation: dsh-ssp-spin-right 1.5s ease-in-out infinite; }',
      '@keyframes dsh-ssp-spin-rotate { to { transform: rotate(360deg); } }',
      '@keyframes dsh-ssp-spin-left { 0%, 100% { transform: rotate(99deg); } 50% { transform: rotate(62.5deg); } }',
      '@keyframes dsh-ssp-spin-right { 0%, 100% { transform: rotate(-99deg); } 50% { transform: rotate(-62.5deg); } }',
      '@media (prefers-reduced-motion: reduce) { .dsh-ssp-spinner-rotor, .dsh-ssp-spinner-arc { animation: none; will-change: auto; } }',
      '.dsh-ssp-body { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; margin: 0 12px 0 var(--dsh-sidebar-label-gap, 6px); }',
      '.dsh-ssp-title { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }',
      '.dsh-ssp-workspace { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 10px; line-height: 14px; color: var(--dsw-alias-link); }',
      '.dsh-ssp-meta { flex: none; font-size: 10px; line-height: 16px; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); margin-inline-end: -1px; font-variant-numeric: tabular-nums; white-space: nowrap; }',
      '.dsh-ssp-toolbar { display: flex; justify-content: space-between; align-items: center; height: 20px; margin: 0 6px -2px; padding-inline-start: calc(var(--dsh-sidebar-row-padding, 12px) - 6px); }',
      '.dsh-ssp-heading { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12px; line-height: 20px; color: var(--dsw-alias-label-primary); }',
      '.dsh-ssp-pin { display: inline-flex; align-items: center; justify-content: center; width: 22px; height: 20px; padding: 0; border: 0; border-radius: var(--dsw-radius-sm, 6px); background: transparent; color: var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary)); cursor: pointer; }',
      '@media (hover: hover) { .dsh-ssp-pin:hover { background-color: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); } }',
      '.dsh-ssp-pin:focus-visible { outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary, var(--dsw-alias-link))); outline-offset: -2px; }',
      '.dsh-ssp-pin--active { color: var(--dsw-alias-link); }',
      '.dsh-ssp-portal { flex: none; min-width: 0; }',
      '.dsh-ssp-portal .dsh-ssp-root { margin-inline: 0; border-top: 0; border-bottom: 1px solid var(--dsw-alias-border-l1); padding: 6px 0 10px; }',
    ].join('\n');

    function pendingLabel(kind, t) {
      if (kind === 'approval') return t('pending.approval');
      if (kind === 'plan-review') return t('pending.planReview');
      if (kind === 'question') return t('pending.question');
      return t('pending.other');
    }

    function currentRowSessionId(list) {
      let session = Object.values(list.byId).find(row => (row.retainedBy.mainView ?? 0) > 0);
      const seen = new Set();
      while ((session?.origin === 'subagent' || session?.origin === 'side')
        && session.parentId !== undefined && !seen.has(session.id)) {
        seen.add(session.id);
        const parent = list.byId[session.parentId];
        if (parent === undefined) break;
        session = parent;
      }
      return session?.id;
    }

    function formatCompact(updatedAt, t) {
      if (typeof updatedAt !== 'number' || !Number.isFinite(updatedAt)) return '';
      const diff = Math.max(0, Date.now() - updatedAt);
      const seconds = Math.floor(diff / 1000);
      if (seconds < 60) return t('time.now');
      const minutes = Math.floor(seconds / 60);
      if (minutes < 60) return t('time.minutes', { n: minutes });
      const hours = Math.floor(minutes / 60);
      if (hours < 24) return t('time.hours', { n: hours });
      const days = Math.floor(hours / 24);
      if (days < 30) return t('time.days', { n: days });
      const months = Math.floor(days / 30);
      if (months < 12) return t('time.months', { n: months });
      return t('time.years', { n: Math.floor(months / 12) });
    }

    function workspaceNameOf(summary, workspaceBySession) {
      const title = workspaceBySession.get(summary.id);
      if (typeof title === 'string' && title !== '') return title;
      if (typeof summary.cwd === 'string' && summary.cwd !== '') {
        const parts = summary.cwd.split(/[\\/]+/).filter(Boolean);
        if (parts.length > 0) return parts[parts.length - 1];
      }
      return '';
    }

    function buildGroups(list, statuses, archivedIds, workspaces) {
      const archived = new Set(archivedIds || []);
      const workspaceBySession = new Map();
      for (const workspace of workspaces || []) {
        if (workspace === null || typeof workspace !== 'object') continue;
        const title = typeof workspace.title === 'string' ? workspace.title : '';
        if (title === '') continue;
        for (const sessionId of workspace.sessionIds || []) {
          if (!workspaceBySession.has(sessionId)) workspaceBySession.set(sessionId, title);
        }
      }
      const groups = { action: [], unread: [], running: [], recent: [] };
      const assigned = new Set();
      const recentCandidates = [];
      for (const id of list.ids) {
        const summary = list.byId[id];
        if (summary === undefined) continue;
        if (summary.origin === 'subagent' || summary.origin === 'side') continue;
        if (summary.blank) continue;
        if (archived.has(id)) continue;
        const status = statuses.get(id);
        let group;
        if (status !== undefined) {
          if (status.pendingInteraction !== undefined) group = 'action';
          else if (status.completionUnread === true) group = 'unread';
          else if ((status.running ?? summary.running) === true) group = 'running';
        }
        const item = {
          id,
          title: summary.displayTitle || summary.title || id,
          workspace: workspaceNameOf(summary, workspaceBySession),
          updatedAt: summary.updatedAt,
          failed: status?.completionFailed === true,
          pendingKind: status?.pendingInteraction?.kind,
        };
        if (group !== undefined) {
          assigned.add(id);
          groups[group].push(item);
        } else {
          recentCandidates.push(item);
        }
      }
      const byLatest = (a, b) => {
        if (b.updatedAt !== a.updatedAt) return b.updatedAt - a.updatedAt;
        return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
      };
      for (const key of ['action', 'unread', 'running']) {
        groups[key].sort(byLatest);
      }
      groups.recent = recentCandidates
        .filter(item => !assigned.has(item.id))
        .sort(byLatest)
        .slice(0, 5);
      return groups;
    }

    function PinButton({ pinned, onTogglePin, t }) {
      const label = pinned ? t('unpin') : t('pin');
      return h('button', {
        type: 'button',
        className: 'dsh-ssp-pin' + (pinned ? ' dsh-ssp-pin--active' : ''),
        'aria-label': label,
        'aria-pressed': pinned,
        title: label,
        onClick: onTogglePin,
      }, h('svg', {
        viewBox: '0 0 24 24',
        width: 12,
        height: 12,
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 2,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': 'true',
      },
        h('path', { d: 'M12 17v5' }),
        h('path', { d: 'M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z' }),
      ));
    }

    function RowIndicator({ kind }) {
      if (kind === 'running') {
        return h('span', { className: 'dsh-ssp-spinner', 'aria-hidden': 'true' },
          h('span', { className: 'dsh-ssp-spinner-track' }),
          h('span', { className: 'dsh-ssp-spinner-rotor' },
            h('span', { className: 'dsh-ssp-spinner-clip', 'data-side': 'left' },
              h('span', { className: 'dsh-ssp-spinner-arc' })),
            h('span', { className: 'dsh-ssp-spinner-clip', 'data-side': 'right' },
              h('span', { className: 'dsh-ssp-spinner-arc' })),
          ),
        );
      }
      return h('span', { className: 'dsh-ssp-dot dsh-ssp-dot--' + kind });
    }

    function StatusPanel({ groups, openSession, currentId, t, pinned, onTogglePin }) {
      const sections = [];
      if (groups.action.length > 0) {
        sections.push({
          key: 'action',
          label: t('group.action'),
          items: groups.action,
          meta: item => pendingLabel(item.pendingKind, t),
          dot: () => 'action',
        });
      }
      if (groups.unread.length > 0) {
        sections.push({
          key: 'unread',
          label: t('group.unread'),
          items: groups.unread,
          meta: item => item.failed ? t('failed') : formatCompact(item.updatedAt, t),
          dot: item => item.failed ? 'failed' : 'unread',
        });
      }
      if (groups.running.length > 0) {
        sections.push({
          key: 'running',
          label: t('group.running'),
          items: groups.running,
          meta: item => formatCompact(item.updatedAt, t),
          dot: () => 'running',
        });
      }
      if (groups.recent.length > 0) {
        sections.push({
          key: 'recent',
          label: t('group.recent'),
          items: groups.recent,
          meta: item => formatCompact(item.updatedAt, t),
          dot: () => 'recent',
        });
      }
      if (sections.length === 0) return null;
      return h('div', { className: 'dsh-ssp-root', role: 'region', 'aria-label': t('region') },
        h('div', { className: 'dsh-ssp-toolbar' },
          h('span', { className: 'dsh-ssp-heading' }, t('title')),
          h(PinButton, { pinned, onTogglePin, t }),
        ),
        sections.map(section => h('div', { key: section.key, className: 'dsh-ssp-group' },
          h('div', { className: 'dsh-ssp-group-header' },
            h('span', null, section.label),
            h('span', { className: 'dsh-ssp-count' }, String(section.items.length)),
          ),
          section.items.map((item) => {
            const dot = section.dot(item);
            const meta = section.meta(item);
            return h('button', {
              key: item.id,
              type: 'button',
              className: 'dsh-ssp-row' + (item.id === currentId ? ' dsh-ssp-row--current' : ''),
              'aria-current': item.id === currentId ? 'page' : undefined,
              title: item.title,
              onClick: () => { openSession(item.id); },
            },
              h('span', { className: 'dsh-ssp-leading', 'aria-hidden': 'true' },
                h(RowIndicator, { kind: dot }),
              ),
              h('span', { className: 'dsh-ssp-body' },
                h('span', { className: 'dsh-ssp-title' }, item.title),
                item.workspace ? h('span', { className: 'dsh-ssp-workspace' }, '#' + item.workspace) : null,
              ),
              meta ? h('span', { className: 'dsh-ssp-meta' }, meta) : null,
            );
          }),
        )),
      );
    }

    function readPinned() {
      try { return window.localStorage.getItem(PIN_KEY) === '1'; } catch { return false; }
    }

    function useListAreaHost(enabled) {
      const [host, setHost] = useState(null);
      useEffect(() => {
        if (!enabled) {
          setHost(null);
          return undefined;
        }
        let area = null;
        let hostEl = null;
        let areaObserver = null;
        let bodyObserver = null;
        const tryMount = () => {
          const found = document.querySelector('[data-sidebar-list-area]');
          if (found === null) return false;
          area = found;
          hostEl = document.createElement('div');
          hostEl.className = 'dsh-ssp-portal';
          area.insertBefore(hostEl, area.firstChild);
          area.scrollTop = 0;
          areaObserver = new MutationObserver(() => {
            if (hostEl !== null && !hostEl.isConnected) {
              area.insertBefore(hostEl, area.firstChild);
              area.scrollTop = 0;
            }
          });
          areaObserver.observe(area, { childList: true });
          setHost(hostEl);
          return true;
        };
        if (!tryMount()) {
          bodyObserver = new MutationObserver(() => {
            if (tryMount() && bodyObserver !== null) {
              bodyObserver.disconnect();
              bodyObserver = null;
            }
          });
          bodyObserver.observe(document.body, { childList: true, subtree: true });
        }
        return () => {
          if (bodyObserver !== null) bodyObserver.disconnect();
          if (areaObserver !== null) areaObserver.disconnect();
          if (hostEl !== null && hostEl.parentNode !== null) hostEl.parentNode.removeChild(hostEl);
        };
      }, [enabled]);
      return host;
    }

    function ActionLayer({ wide, children, useSessions, useSessionStatus, useWorkspaces, openSession, t }) {
      const list = useSessions(state => state);
      const statuses = useSessionStatus(state => state);
      const workspaces = useWorkspaces(state => state);
      const archived = workspaces.archivedSessionIds;
      const workspaceItems = workspaces.items;
      const groups = useMemo(
        () => buildGroups(list, statuses, archived, workspaceItems),
        [list, statuses, archived, workspaceItems],
      );
      const [pinned, setPinned] = useState(readPinned);
      const togglePinned = () => {
        setPinned((previous) => {
          const next = !previous;
          try { window.localStorage.setItem(PIN_KEY, next ? '1' : '0'); } catch { /* storage unavailable */ }
          return next;
        });
      };
      const host = useListAreaHost(wide && !pinned);
      if (!wide) return children;
      const currentId = currentRowSessionId(list);
      const panel = h(StatusPanel, { groups, openSession, currentId, t, pinned, onTogglePin: togglePinned });
      return h('div', { className: 'dsh-ssp-slot' },
        h('style', null, CSS),
        children,
        pinned ? panel : null,
        !pinned && host !== null ? ReactDOM.createPortal(panel, host) : null,
      );
    }

    return {
      inject: ['slots', 'locale', 'uiWorkspace', 'uiSession:sessionStatus'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { en, ru }), 'session-status-panel: dictionaries');
        const openSession = (sessionId) => { ctx.uiWorkspace.openSession(sessionId); };
        ctx.slots.inject('sidebar.session.action', () => ctx.slots.register({
          name: 'sidebar.session.action',
          id: 'session-status-panel',
          order: 100,
          locale: NS,
          inject: () => ({ openSession }),
        }, ActionLayer));
      },
    };
  },
});
