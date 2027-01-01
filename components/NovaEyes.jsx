/**
 * Nova's face for a ball drawn outside the Harmony pages: the smiling eyes and
 * cheeks of her face in the team (components/harmony/core.jsx, LOOK.smile), in
 * the same places. The parent must be a size container (.vg-orb is; .nv-ball
 * makes one). Styles in app/voice.css.
 */
export default function NovaEyes() {
  return <span className="nv-eyes" aria-hidden="true"><i className="ck" /><i className="ck" /><i className="arc" /><i className="arc" /></span>;
}
