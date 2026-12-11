'use client';

import { useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import s from './SduiDemo.module.css';

/*
 * A small, self-contained demo of Server-Driven UI. The page is described by
 * a config; a registry maps each block type to a component; the renderer walks
 * the config. Changing the config changes the page, with no new build.
 * Sample data only.
 */

type BlockType = 'BikeSummary' | 'PlanCard' | 'NcbQuestion' | 'AddOns' | 'ContinueButton';

type Block = {
  type: BlockType;
  visible: boolean;
  props: Record<string, string | number | string[]>;
};

const INITIAL: Block[] = [
  { type: 'BikeSummary', visible: true, props: { bike: '350 cc motorcycle', registered: 2022, city: 'Bengaluru' } },
  { type: 'PlanCard', visible: true, props: { plan: 'Comprehensive', premium: 1840, style: 'filled' } },
  { type: 'NcbQuestion', visible: false, props: { question: 'Did you make a claim last year?' } },
  { type: 'AddOns', visible: true, props: { items: ['Zero depreciation', 'Roadside assistance', 'Engine protect'] } },
  { type: 'ContinueButton', visible: true, props: { label: 'Continue' } },
];

const NAMES: Record<BlockType, string> = {
  BikeSummary: 'Bike summary',
  PlanCard: 'Plan card',
  NcbQuestion: 'No Claims Bonus question',
  AddOns: 'Add-ons',
  ContinueButton: 'Continue button',
};

const rupees = new Intl.NumberFormat('en-IN');

/* The registry: block type to component. */
const registry: Record<BlockType, (props: Block['props']) => ReactNode> = {
  BikeSummary: (p) => (
    <div className={s.pvSummary}>
      <span className={s.pvLabel}>Your bike</span>
      <strong>{p.bike}</strong>
      <span>
        Registered {p.registered}, {p.city}
      </span>
    </div>
  ),
  PlanCard: (p) => (
    <div className={s.pvPlan} data-style={p.style}>
      <span className={s.pvLabel}>Plan</span>
      <strong>{p.plan}</strong>
      <span className={s.pvPrice}>₹{rupees.format(Number(p.premium))} a year</span>
    </div>
  ),
  NcbQuestion: (p) => (
    <div className={s.pvQuestion}>
      <strong>{p.question}</strong>
      <span className={s.pvChoices}>
        <span>Yes</span>
        <span>No</span>
      </span>
    </div>
  ),
  AddOns: (p) => (
    <div className={s.pvAddons}>
      <span className={s.pvLabel}>Add-ons</span>
      {(p.items as string[]).map((item) => (
        <span key={item} className={s.pvAddon}>
          {item}
        </span>
      ))}
    </div>
  ),
  ContinueButton: (p) => <div className={s.pvButton}>{p.label}</div>,
};

/* Animate layout changes where the browser supports view transitions. */
function withTransition(apply: () => void) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && typeof document.startViewTransition === 'function') {
    document.startViewTransition(() => flushSync(apply));
  } else {
    apply();
  }
}

export function SduiDemo() {
  const [blocks, setBlocks] = useState<Block[]>(INITIAL);

  const update = (next: (current: Block[]) => Block[]) => withTransition(() => setBlocks(next));

  const move = (index: number, by: -1 | 1) =>
    update((current) => {
      const target = index + by;
      const a = current[index];
      const b = current[target];
      if (!a || !b) return current;
      const copy = [...current];
      copy[index] = b;
      copy[target] = a;
      return copy;
    });

  const toggle = (index: number) =>
    update((current) => current.map((block, i) => (i === index ? { ...block, visible: !block.visible } : block)));

  const restyle = (index: number) =>
    update((current) =>
      current.map((block, i) =>
        i === index
          ? { ...block, props: { ...block.props, style: block.props.style === 'filled' ? 'outline' : 'filled' } }
          : block,
      ),
    );

  const shown = blocks.filter((block) => block.visible);

  return (
    <div className={s.demo}>
      <div className={s.lead}>
        <h4 className={s.heading}>Try the idea</h4>
        <p>
          The rendered page comes from the config. Reorder, hide or restyle a block and the page follows, with no
          new build.
        </p>
        <p className={s.small}>A small demo with sample data, written for this site.</p>
        <button type="button" className={s.reset} onClick={() => update(() => INITIAL)}>
          Reset the config
        </button>
      </div>

      <div className={s.panes}>
        <div className={s.pane}>
          <p className={`${s.paneTitle} narrow`}>Config</p>
          <ul className={s.rows}>
            {blocks.map((block, index) => (
              <li
                key={block.type}
                className={s.row}
                data-hidden={!block.visible}
                style={{ viewTransitionName: `sdui-row-${block.type}` }}
              >
                <span className={s.rowName}>{NAMES[block.type]}</span>
                <span className={s.rowActions}>
                  {block.type === 'PlanCard' ? (
                    <button type="button" className={s.textButton} onClick={() => restyle(index)}>
                      Restyle
                    </button>
                  ) : null}
                  <button
                    type="button"
                    className={s.textButton}
                    aria-pressed={!block.visible}
                    onClick={() => toggle(index)}
                  >
                    {block.visible ? 'Hide' : 'Show'}
                    <span className="visuallyHidden"> {NAMES[block.type]}</span>
                  </button>
                  <button
                    type="button"
                    className={s.iconButton}
                    aria-label={`Move ${NAMES[block.type]} up`}
                    disabled={index === 0}
                    onClick={() => move(index, -1)}
                  >
                    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                      <path d="M8 12.5v-9M4 7l4-4 4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className={s.iconButton}
                    aria-label={`Move ${NAMES[block.type]} down`}
                    disabled={index === blocks.length - 1}
                    onClick={() => move(index, 1)}
                  >
                    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                      <path d="M8 3.5v9M4 9l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                  </button>
                </span>
              </li>
            ))}
          </ul>
          <pre className={s.json} tabIndex={0} aria-label="The page config as JSON">
            <code>{JSON.stringify(blocks, null, 2)}</code>
          </pre>
        </div>

        <div className={s.pane}>
          <p className={`${s.paneTitle} narrow`}>Rendered page</p>
          <div className={s.preview} aria-hidden="true">
            {shown.map((block) => (
              <div key={block.type} style={{ viewTransitionName: `sdui-block-${block.type}` }}>
                {registry[block.type](block.props)}
              </div>
            ))}
            {shown.length === 0 ? <p className={s.empty}>Every block is hidden. Show one to render it.</p> : null}
          </div>
          <p className="visuallyHidden" role="status">
            {shown.length > 0
              ? `The page shows, in order: ${shown.map((block) => NAMES[block.type]).join(', ')}.`
              : 'The page is empty.'}
          </p>
        </div>
      </div>
    </div>
  );
}
