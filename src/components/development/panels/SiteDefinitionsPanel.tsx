/**
  File: SiteDefinitionsPanel.tsx | Author: Chace Nielson
  Date Created: Dec 17, 2026
  Date Updated: Dec 17, 2026

  Description:
  - Provide a searchable developer glossary for expedition, map, and progress terminology.

  Usage:
  - Open Site definitions from the developer Display & language menu.

  Notes:
  - Developer-only copy stays in English independent of the learner language.
 */

// React
import { useMemo, useState } from 'react'

// Application code
import { DevPanel } from './DevPanel'

type SiteDefinition = {
  term: string
  definition: string
  example: string
}

const SITE_DEFINITIONS: readonly SiteDefinition[] = [
  {
    term: 'Expedition',
    definition:
      'A complete learning module made from one or more destinations and shared saved progress.',
    example:
      'Testing Module 1 combines a map, activity, two fieldwork sessions, and quizzes.',
  },
  {
    term: 'Module',
    definition:
      'The code and content contract that owns an expedition’s routes, checkpoints, objectives, map, journal entries, and tools.',
    example:
      'Ordered Testing Module 2 registers two study areas before its activity and quizzes.',
  },
  {
    term: 'Checkpoint',
    definition:
      'One atomic learner event saved the first time it is reached; repeated visits may still publish an event.',
    example:
      'Selecting a POI, finishing audio, turning on a layer, or visiting fieldwork reaches a checkpoint.',
  },
  {
    term: 'Data Found',
    definition:
      'A learner-facing count of reached checkpoints for an expedition or destination.',
    example:
      'A map section showing Data Found: 6/8 means six of its configured map checkpoints are saved.',
  },
  {
    term: 'Objective',
    definition:
      'Derived guidance that explains what the learner should do next; objectives do not store duplicate completion data.',
    example:
      '“Inspect the pipelines layer” evaluates the pipelines inspection checkpoint.',
  },
  {
    term: 'Objective condition',
    definition:
      'The saved fact that completes an objective: one checkpoint, several checkpoints, a journal entry, or a quiz pass.',
    example:
      'The testing activity objective uses a checkpoints condition for its required media.',
  },
  {
    term: 'Objective order: sequential',
    definition:
      'Later required objectives are suggested only after the previous required objective is complete.',
    example:
      'Ordered Module 2 keeps Southern Prairie before Northern Alberta, then Activity.',
  },
  {
    term: 'Objective order: any',
    definition:
      'Every incomplete required branch is available, but the UI still chooses one stable branch as the current suggestion.',
    example:
      'Testing Module 1 can complete fieldwork one and fieldwork two in either order.',
  },
  {
    term: 'Objective branch',
    definition:
      'A child objective path within a parent. A page-specific branch wins when the learner is already on its destination.',
    example:
      'On the activity page, its next activity child is shown instead of an unrelated map objective.',
  },
  {
    term: 'Optional objective',
    definition:
      'An objective displayed with optional styling that never blocks its parent or later required objectives.',
    example:
      'Testing Module 1’s video and advanced quiz remain visible but do not block completion.',
  },
  {
    term: 'Destination',
    definition:
      'A module-owned route type such as overview, explore, activity, fieldwork, or quiz.',
    example:
      'The objective destination highlights Activity in the expedition menu once map work is complete.',
  },
  {
    term: 'Destination requirement',
    definition:
      'The checkpoint list that locks a route until its prerequisite work is complete.',
    example:
      'Module 2 locks Activity until all Southern Prairie and Northern Alberta map tasks are saved.',
  },
  {
    term: 'Study area',
    definition:
      'One bounded or unbounded map experience with its own camera, layers, POIs, hotspots, objects, and plane settings.',
    example:
      'Module 2 moves from Southern Prairie to Northern Alberta through the Study Areas picker.',
  },
  {
    term: 'Point of interest (POI)',
    definition:
      'A primary map marker that can open information and optionally reach a selected checkpoint.',
    example:
      'The northern sample POI reaches its own visit checkpoint when selected.',
  },
  {
    term: 'Hotspot',
    definition:
      'A smaller map discovery such as a tooltip, media viewer, model, message, or flashlight search.',
    example:
      'Module 1 uses five hotspots in Lundbreck, including a tooltip and a flashlight game.',
  },
  {
    term: 'Map layer',
    definition:
      'A GeoJSON line or polygon drawn on a map and controlled from the Layers panel.',
    example:
      'The Swift Fox range is inspected, while the pipelines layer can require both show and inspect checkpoints.',
  },
  {
    term: 'Journal entry',
    definition:
      'A module-owned content group whose completion is derived from all of its required checkpoints.',
    example:
      'The listening entry completes after all four required audio checkpoints are reached.',
  },
  {
    term: 'Expedition progress',
    definition:
      'The journal-entry completion summary used by peaks, status text, and expedition completion.',
    example:
      'An overview peak can show 3/11 journal entries complete independently of Data Found.',
  },
  {
    term: 'Save data',
    definition:
      'Browser-persisted source state kept behind repositories and providers; derived UI does not create a duplicate save.',
    example:
      'Checkpoints are saved in expedition progress, while map preferences and sessions use separate repositories.',
  },
]

type SiteDefinitionsPanelProps = {
  onClose: () => void
}

export function SiteDefinitionsPanel({ onClose }: SiteDefinitionsPanelProps) {
  const [query, setQuery] = useState('')
  const normalizedQuery = query.trim().toLocaleLowerCase()
  const definitions = useMemo(
    () =>
      normalizedQuery
        ? SITE_DEFINITIONS.filter((item) =>
            `${item.term} ${item.definition} ${item.example}`
              .toLocaleLowerCase()
              .includes(normalizedQuery),
          )
        : SITE_DEFINITIONS,
    [normalizedQuery],
  )

  return (
    <DevPanel title="Site definitions" onBack={onClose}>
      <p className="mb-3 text-sm text-muted">
        Search the shared vocabulary used by modules, objectives, maps, save
        data, and developer tools.
      </p>
      <label className="mb-4 block">
        <span className="sr-only">Search site definitions</span>
        <input
          type="search"
          className="form-control w-full"
          placeholder="Search terms or examples…"
          value={query}
          onChange={(event) => setQuery(event.currentTarget.value)}
        />
      </label>
      <p className="mb-3 text-xs font-semibold text-muted" role="status">
        {definitions.length} of {SITE_DEFINITIONS.length} definitions
      </p>
      <dl className="space-y-3">
        {definitions.map((item) => (
          <div key={item.term} className="rounded-xl border border-line p-3">
            <dt className="font-bold text-pine">{item.term}</dt>
            <dd className="mt-1 text-sm text-ink">
              {item.definition}
              <span className="mt-2 block text-muted">
                <strong>Example:</strong> {item.example}
              </span>
            </dd>
          </div>
        ))}
      </dl>
      {definitions.length === 0 && (
        <p className="text-sm text-muted">
          No definitions match “{query.trim()}”.
        </p>
      )}
    </DevPanel>
  )
}
