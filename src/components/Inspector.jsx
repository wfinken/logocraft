import { FONTS, PALETTES, WEIGHT_NAMES, fontById, nearestWeight, symbolById } from '../logo/catalog.js';
import { BADGES, badgePath } from '../logo/badges.js';
import { companion } from '../logo/color.js';
import { monogram } from '../logo/text.js';
import { ColorField, Section, Segmented, Select, Slider, Switch } from './controls.jsx';
import FontPicker from './FontPicker.jsx';
import SymbolPicker from './SymbolPicker.jsx';

const TABS = [['name', 'Name'], ['symbol', 'Symbol'], ['layout', 'Layout'], ['color', 'Color'], ['export', 'Export']];
const PAINT = [['ink', 'Text'], ['symbol', 'Symbol']];
const percent = (value) => `${value}%`;
const signed = (value) => (value > 0 ? `+${value}` : String(value).replace('-', '−'));
const degrees = (value) => `${value}°`;
const weights = (id) => fontById(id).weights.map((weight) => [String(weight), WEIGHT_NAMES[weight]]);

const UNTOUCHED = { symbolScale: 100, rotation: 0, offsetX: 0, offsetY: 0, flipX: false, flipY: false };

export default function Inspector({ settings, set, tab, onTab, onResetAll, children }) {
    const field = (key) => ({ value: settings[key], onChange: (value) => set({ [key]: value }) });
    const toggle = (key) => ({ checked: settings[key], onChange: (value) => set({ [key]: value }) });
    const shows = (id) => tab === id;
    const taglineFont = settings.taglineFont === 'match' ? settings.font : settings.taglineFont;
    const hasSymbol = settings.content !== 'name';
    const adjusted = Object.entries(UNTOUCHED).some(([key, value]) => settings[key] !== value);

    return (
        <aside className="inspector" aria-label="Logo settings">
            <nav className="tabs" aria-label="Settings">
                {TABS.map(([id, label]) => (
                    <button key={id} type="button" aria-pressed={tab === id} onClick={() => onTab(id)}>
                        {label}
                    </button>
                ))}
            </nav>
            <div className="sections">
                <Section id="name" title="Name" active={shows('name')}>
                    <label className="text">
                        <span>Brand name</span>
                        <input type="text" maxLength={60} autoComplete="off" spellCheck={false} {...input(field('name'))} />
                    </label>
                    <label className="text">
                        <span>Tagline</span>
                        <input type="text" maxLength={90} autoComplete="off" placeholder="Optional" {...input(field('tagline'))} />
                    </label>
                    <FontPicker
                        settings={settings}
                        onChange={(font) => set({ font, weight: nearestWeight(font, settings.weight) })}
                    />
                    <Segmented
                        label="Capitals"
                        options={[['typed', 'As typed'], ['upper', 'ABC'], ['title', 'Abc'], ['lower', 'abc']]}
                        {...field('letterCase')}
                    />
                    {weights(settings.font).length > 1 && (
                        <label className="row">
                            <span>Weight</span>
                            <Select
                                label="Weight"
                                value={String(nearestWeight(settings.font, settings.weight))}
                                options={weights(settings.font)}
                                onChange={(value) => set({ weight: Number(value) })}
                            />
                        </label>
                    )}
                    <Slider label="Letter spacing" min={-10} max={40} step={1} format={signed} {...field('tracking')} />
                    <Switch label="One word per line" {...toggle('wrap')} />

                    {settings.tagline.trim() && (
                        <>
                            <h3>Tagline</h3>
                            <div className="split">
                                <Select
                                    label="Tagline typeface"
                                    options={[['match', 'Same as name'], ...FONTS.map(({ id, name }) => [id, name])]}
                                    {...field('taglineFont')}
                                />
                                <Select
                                    label="Tagline weight"
                                    value={String(nearestWeight(taglineFont, settings.taglineWeight))}
                                    options={weights(taglineFont)}
                                    onChange={(value) => set({ taglineWeight: Number(value) })}
                                />
                            </div>
                            <Slider label="Size" min={16} max={70} step={1} format={percent} {...field('taglineSize')} />
                            {!settings.taglineFit && (
                                <Slider label="Letter spacing" min={-5} max={60} step={1} format={signed} {...field('taglineTracking')} />
                            )}
                            <Switch label="Space out to the name’s width" {...toggle('taglineFit')} />
                        </>
                    )}
                </Section>

                <Section id="symbol" title="Symbol" active={shows('symbol')}>
                    {!hasSymbol && <p className="hint">The logo is showing the name only. Change that under Layout.</p>}
                    <Segmented label="Kind of symbol" hideLabel options={[['symbol', 'Symbol'], ['monogram', 'Monogram']]} {...field('symbolKind')} />
                    {settings.symbolKind === 'symbol' ? (
                        <>
                            <SymbolPicker {...field('symbol')} />
                            {symbolById(settings.symbol).line && (
                                <Slider label="Line weight" min={0.75} max={3.5} step={0.25} {...field('stroke')} />
                            )}
                        </>
                    ) : (
                        <label className="text">
                            <span>Letters</span>
                            <input type="text" maxLength={3} autoComplete="off" placeholder={monogram({ ...settings, letters: '' })} {...input(field('letters'))} />
                        </label>
                    )}

                    <h3>Badge</h3>
                    <div className="badges" role="group" aria-label="Badge shape">
                        {BADGES.map(([id, label]) => (
                            <button key={id} type="button" title={label} aria-label={label} aria-pressed={settings.badge === id} onClick={() => set({ badge: id })}>
                                <svg viewBox="-4 -4 108 108" aria-hidden="true">
                                    <path d={badgePath(id, 24) ?? 'M22 22L78 78M78 22L22 78'} className={id === 'none' ? 'line' : 'solid'} />
                                </svg>
                            </button>
                        ))}
                    </div>
                    {settings.badge !== 'none' && (
                        <>
                            <Segmented label="Badge style" hideLabel options={[['solid', 'Solid'], ['outline', 'Outline']]} {...field('badgeStyle')} />
                            {settings.badge === 'square' && <Slider label="Corners" min={0} max={50} step={1} format={percent} {...field('corner')} />}
                            {settings.badgeStyle === 'solid' ? (
                                <Switch label="Cut the symbol out" {...toggle('cutout')} />
                            ) : (
                                <>
                                    <Slider label="Border" min={0} max={16} step={0.5} {...field('border')} />
                                    <Switch label="Dotted border" {...toggle('dashed')} />
                                </>
                            )}
                        </>
                    )}

                    <h3>
                        Adjust
                        {adjusted && <button type="button" onClick={() => set(UNTOUCHED)}>Reset</button>}
                    </h3>
                    <Slider label={settings.badge === 'none' ? 'Scale' : 'Scale in badge'} min={40} max={160} step={1} format={percent} {...field('symbolScale')} />
                    <Slider label="Rotate" min={-180} max={180} step={1} format={degrees} {...field('rotation')} />
                    {settings.badge !== 'none' && (
                        <div className="pair">
                            <Slider label="Across" min={-30} max={30} step={0.5} format={signed} {...field('offsetX')} />
                            <Slider label="Down" min={-30} max={30} step={0.5} format={signed} {...field('offsetY')} />
                        </div>
                    )}
                    <div className="pair">
                        <Switch label="Flip across" {...toggle('flipX')} />
                        <Switch label="Flip down" {...toggle('flipY')} />
                    </div>
                </Section>

                <Section id="layout" title="Layout" active={shows('layout')}>
                    <Segmented label="Show" options={[['both', 'Both'], ['symbol', 'Symbol'], ['name', 'Name']]} {...field('content')} />
                    {settings.content !== 'symbol' && (
                        <Segmented label="Arrangement" options={[['inline', 'Side by side'], ['stacked', 'Stacked']]} {...field('layout')} />
                    )}
                    {settings.content !== 'symbol' && settings.layout === 'stacked' && (
                        <Segmented label="Align" options={[['left', 'Left'], ['center', 'Center'], ['right', 'Right']]} {...field('align')} />
                    )}
                    {settings.content !== 'symbol' && settings.layout === 'inline' && (
                        <Segmented label={settings.content === 'both' ? 'Symbol side' : 'Align'} options={[['left', 'Left'], ['right', 'Right']]} {...field('side')} />
                    )}
                    {settings.content === 'both' && (
                        <>
                            <Slider label="Symbol size" min={50} max={250} step={1} format={percent} {...field('symbolSize')} />
                            <Slider label="Gap" min={0} max={140} step={1} {...field('gap')} />
                        </>
                    )}
                    <Switch label="Soft shadow" {...toggle('shadow')} />
                </Section>

                <Section id="color" title="Color" active={shows('color')}>
                    <div className="palettes" role="group" aria-label="Palettes">
                        {PALETTES.map(({ name, ...colors }) => (
                            <button
                                key={name}
                                type="button"
                                title={name}
                                aria-label={name}
                                aria-pressed={Object.entries(colors).every(([key, value]) => settings[key] === value)}
                                style={{ background: colors.paper }}
                                onClick={() => set(colors)}
                            >
                                <svg viewBox="0 0 64 40" aria-hidden="true">
                                    <circle cx="21" cy="20" r="9" fill={colors.primary} />
                                    <path d="M21 11a9 9 0 0 1 0 18z" fill={colors.secondary} />
                                    <path d="M36 16h15M36 24h9" stroke={colors.ink} strokeWidth="4" strokeLinecap="round" />
                                </svg>
                            </button>
                        ))}
                    </div>
                    <Segmented label="Symbol fill" options={[['solid', 'Solid'], ['gradient', 'Gradient']]} {...field('fill')} />
                    <ColorField label={settings.fill === 'gradient' ? 'Symbol, from' : 'Symbol'} {...field('primary')} />
                    {settings.fill === 'gradient' && (
                        <>
                            <ColorField label="Symbol, to" {...field('secondary')} />
                            <button type="button" className="quiet" onClick={() => set({ secondary: companion(settings.primary) })}>
                                Match the second color to the first
                            </button>
                            <Slider label="Angle" min={0} max={360} step={5} format={degrees} {...field('angle')} />
                        </>
                    )}
                    <ColorField label="Text" {...field('ink')} />
                    <Segmented label="Name uses" options={PAINT} {...field('namePaint')} />
                    {settings.tagline.trim() && <Segmented label="Tagline uses" options={PAINT} {...field('taglinePaint')} />}
                    <Segmented label="Background" options={[['color', 'Color'], ['none', 'None']]} {...field('background')} />
                    {settings.background === 'color' && <ColorField label="Background" {...field('paper')} />}
                </Section>
                <button type="button" className="reset-all" onClick={onResetAll}>
                    Start over
                </button>
            </div>
            <div className="export" data-active={shows('export')}>{children}</div>
        </aside>
    );
}

function input({ value, onChange }) {
    return { value, onChange: (event) => onChange(event.target.value) };
}
