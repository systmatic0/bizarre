import Figure from '../../components/Figure'
import ProjectPage from '../../components/ProjectPage'
import VariableModesPlayground from '../../components/variableModes/VariableModesPlayground'
import { contextualVariables } from './projects'

const meta = [
  { label: 'Role', value: 'Design Engineer' },
  { label: 'Year', value: '2025' },
  { label: 'Built with', value: 'Figma variables, Radix Colors, CSS' },
]

function ContextualVariables() {
  return (
    <ProjectPage project={contextualVariables} meta={meta}>
      <section>
        <p>
          A set of Figma variables that gives basic components their look through modes. A component is drawn once. Its color, meaning, style and size come from the modes set on it, or on any frame around it.
        </p>
        <p>
          Two color modes, eight contexts, five variants and three sizes make 240 combinations, and they work the same for a button, a badge or an alert.
        </p>
        <p>
          The variables are layered the way tokens are in code, so design and code can share the same structure.
        </p>
        <p>
          The Figma file is free on <a href='https://www.figma.com/community/file/1555107413093172358' target='_blank' rel='noopener noreferrer'>Figma Community</a>, and all the tokens are in one <a href='/contextual-variable-system/tokens.css' target='_blank' rel='noopener noreferrer'>CSS file</a>.
        </p>
      </section>

      <section>
        <h2>Try the modes</h2>
        <p>Pick a mode and follow each value back to where it comes from.</p>
      </section>

      <VariableModesPlayground />

      <section>
        <h2>How the collections connect</h2>
        <p>
          There are three layers: primitives, semantics and component variables. Each one points to the layer below, and modes switch what it points to.
        </p>
      </section>

      <section>
        <p>
          <span>Color</span> is the primitive layer. It has every Radix color, with a separate palette for light and dark mode.
        </p>
      </section>

      <Figure images={[{ src: '/contextual-variable-system/color.webp', alt: 'Color collection: blue steps 1 to 8 with their light and dark hex values' }]} />

      <section>
        <p>
          <span>Context</span> is the semantic layer. It says what something means: neutral, accent, danger, caution, attention, success, info or discover. Each mode picks one Radix color for surfaces, text, icons and borders.
        </p>
      </section>

      <Figure images={[{ src: '/contextual-variable-system/context.webp', alt: 'Context collection: surface variables pointing to indigo in Accent, red in Danger and orange in Caution' }]} />

      <section>
        <p>
          <span>Variant</span> is for the component. It says how loud it is: solid, soft, surface, outline or ghost. Its colors only point to Context, so it works in every color.
        </p>
      </section>

      <Figure images={[{ src: '/contextual-variable-system/variant.webp', alt: 'Variant collection: background, text, icon, border and stroke in Solid, Soft and Surface, with the colors pointing to Context' }]} />

      <section>
        <p>
          <span>Scale</span> is for the component too. It sets the size: small, medium or large. It covers text, icon, gap, padding and radius.
        </p>
      </section>

      <Figure images={[{ src: '/contextual-variable-system/scale.webp', alt: 'Scale collection: gap, padding, radius, size and label values in Small, Medium and Large' }]} />

      <section>
        <p>
          A component only uses Variant and Scale. It never knows it's red, just that it has a background.
        </p>
      </section>

      <section>
        <h2>Why modes</h2>
        <p>
          Tokens often answer one question: what color should this button be? I wanted them to answer a bigger one: what should anything look like, given its context, variant, size and color mode?
        </p>
        <p>
          With a token for every case, eight contexts and five variants would need 40 background tokens for each component. Here there's one, and all components share it.
        </p>
        <ul>
          <li>New components use the variables that are already there.</li>
          <li>Everything follows the same rules, so it looks like it belongs together.</li>
          <li>A color can be changed in one place, without touching the components.</li>
        </ul>
      </section>
    </ProjectPage>
  )
}

export default ContextualVariables
