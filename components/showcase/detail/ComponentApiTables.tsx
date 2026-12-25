import type { ComponentEventDoc, ComponentPropDoc } from '@/data/componentTypes';

interface ComponentApiTablesProps {
  propsList: ComponentPropDoc[];
  eventsList: ComponentEventDoc[];
}

export function ComponentApiTables({ propsList, eventsList }: ComponentApiTablesProps) {
  return (
    <div className="space-y-6">
      <div className="overflow-x-auto bg-card">
        <table className="w-full min-w-[600px] border-collapse text-left font-sans text-sm">
          <thead className="border-b border-dashed border-ink/25 bg-paper/60 font-mono text-xs uppercase tracking-wider text-ink-soft">
            <tr>
              <th className="px-4 py-3">Prop</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Default</th>
              <th className="px-4 py-3">Description</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-dashed divide-ink/15">
            {propsList.map((prop) => (
              <tr key={prop.name}>
                <td className="px-4 py-3 font-mono text-xs font-semibold text-ink">{prop.name}</td>
                <td className="px-4 py-3 font-mono text-xs text-pen">{prop.type}</td>
                <td className="px-4 py-3 font-mono text-xs text-ink-soft">{prop.defaultValue ?? '—'}</td>
                <td className="px-4 py-3 text-ink-soft">{prop.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="overflow-x-auto bg-card">
        <table className="w-full min-w-[480px] border-collapse text-left font-sans text-sm">
          <thead className="border-b border-dashed border-ink/25 bg-paper/60 font-mono text-xs uppercase tracking-wider text-ink-soft">
            <tr>
              <th className="px-4 py-3">Event</th>
              <th className="px-4 py-3">When it fires</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-dashed divide-ink/15">
            {eventsList.map((event) => (
              <tr key={event.name}>
                <td className="px-4 py-3 font-mono text-xs font-semibold text-ink">{event.name}</td>
                <td className="px-4 py-3 text-ink-soft">{event.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
