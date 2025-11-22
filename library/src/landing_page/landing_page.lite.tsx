import {
  PageShell,
  Navbar,
  Section,
  Grid,
  Container,
  Heading,
  Text,
  Eyebrow,
  Button,
  FeatureCard,
  IconCard,
  Accordion,
  AccordionItem,
  Footer, Placeholder
} from '../index';

export default function LandingPage() {
  return (
    <PageShell theme="light">
      {/* --- Navigation --- */}
      <Navbar
        links={
          <>
            <a href="pricing.html" class="nav-link">Pricing</a>
            <a href="https://mintlify.com" class="nav-link">Docs ↗</a>
            <a href="https://substack.com" class="nav-link">Blog ↗</a>
            <a href="https://wellfound.com" class="nav-link">Careers ↗</a>
          </>
        }
        actions={
          <>
            <Button href="#" variant="tertiary" size="compact">Sign In</Button>
            <Button href="#" variant="primary" size="compact">Sign Up</Button>
          </>
        }
      />

      <main>
        {/* --- Hero Section --- */}
        <Section>
          <div class="heading hero centered">
            <Eyebrow href="#">Version 2.0 released!</Eyebrow>
            <Heading level={1} align="center">
              Free template for devtool landing pages
            </Heading>
            <Text size="m" variant="secondary" align="center">
              Use this template to launch a landing page for your next developer tool or open-source project.
            </Text>
            <div class="button-group margin-paragraph centered">
              <Button variant="primary">Sign Up</Button>
              <Button variant="tertiary">Request a Demo</Button>
            </div>
          </div>
          <Container size="wide">
            <Placeholder width="1178px" height="702px" text="Main screenshot"/>
          </Container>
        </Section>

        {/* --- Trusted By (Logos) --- */}
        <Section>
          <Text size="l" weight="bold" align="center">
            Trusted by fast-growing companies worldwide
          </Text>
          {/* Using standard HTML for unique one-off layouts is fine */}
          <div class="clients-container">
            <Placeholder width="110px" height="110px" text="Client 1"/>
            <Placeholder width="110px" height="110px" text="Client 2"/>
            <Placeholder width="110px" height="110px" text="Client 3"/>
            <Placeholder width="110px" height="110px" text="Client 4"/>
          </div>
        </Section>

        {/* --- Feature Grid 1 --- */}
        <Section>
          <div class="heading">
            <Heading level={2} noMargin>Feature showcase blocks</Heading>
            <Text variant="secondary">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros.
            </Text>
          </div>

          {/* Single Column Feature */}
          <Grid>
            <FeatureCard
              title="Feature 1"
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros."

            />
          </Grid>

          {/* Two Column Grid */}
          <Grid columns="2">
            <FeatureCard
              title="Feature 2"
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit."

            />
            <FeatureCard
              title="Feature 3"
              description="Suspendisse varius enim in eros elementum tristique."

            />
          </Grid>

          {/* Three Column Grid */}
          <Grid columns="3">
            <FeatureCard title="Feature 4" description="Short description here."
            />
            <FeatureCard title="Feature 5" description="Medium description here."
            />
            <FeatureCard title="Feature 6" description="Short description here."
            />
          </Grid>
        </Section>

        {/* --- Icons Section --- */}
        <Section>
          <div class="heading centered">
            <Heading level={2} noMargin>Cards with icons</Heading>
            <Text variant="secondary">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Text>
          </div>
          <div class="cards-with-icons-container">
            <IconCard
              layout="horizontal"
              iconClass="fa-regular fa-gem"
              title="Lorem ipsum dolor"
              description="Suspendisse varius enim in eros elementum tristique."
            />
            <IconCard
              layout="horizontal"
              iconClass="fa-solid fa-heart"
              title="Suspendisse varius"
              description="Suspendisse varius enim in eros elementum tristique."
            />
            <IconCard
              layout="horizontal"
              iconClass="fa-regular fa-star"
              title="Duis cursus"
              description="Suspendisse varius enim in eros elementum tristique."
            />
          </div>
        </Section>

        {/* --- Big Image CTA --- */}
        <Section>
          <div class="heading">
            <Heading level={2} noMargin>Block with one big image and CTA</Heading>
            <Text variant="secondary">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Text>
            <div class="button-group margin-paragraph">
              <Button variant="secondary">Request a Demo</Button>
            </div>
          </div>
          <Container size="wide">
            <Placeholder width="100%" height="80vh" text="Main screenshot"/>
          </Container>
        </Section>

        {/* --- Code Block Section (Mixed Layout) --- */}
        <Section>
          <Grid columns="1/2-1" gap="xl">
            <div class="heading">
              <Heading level={2} noMargin>Description and a code block</Heading>
              <Text variant="secondary">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis cursus, mi quis viverra ornare.
              </Text>
            </div>
            <div class="card-code-block dark">
              {/* Paste your raw Shiki HTML or use a Code component if you build one */}
              <pre class="shiki github-dark-default" style={{margin: '0px', color: '#e6edf3'}}>
                <code>
                  <span class="line"><span style={{color: '#8B949E'}}># lefthook.yml</span></span>
                  <span class="line"><span style={{color: '#7EE787'}}>commit-msg</span><span
                    style={{color: '#E6EDF3'}}>:</span></span>
                  {/* ... simplified for brevity ... */}
                </code>
              </pre>
            </div>
          </Grid>
        </Section>

        {/* --- FAQ Section --- */}
        <Section>
          <div class="heading centered">
            <Heading level={2} noMargin>FAQ</Heading>
            <Text variant="secondary">Lorem ipsum dolor sit amet.</Text>
          </div>
          <Accordion>
            <AccordionItem title="How do I use this template?">
              <p>First, clone the template to your account. Then, decide which blocks make sense for your landing and
                delete the rest.</p>
            </AccordionItem>
            <AccordionItem title="How do I adjust the color theme?">
              <p>You can update the color theme in two ways: Switching between light and dark modes, or editing CSS
                variables.</p>
            </AccordionItem>
            <AccordionItem title="How can I update the code block?">
              <p>The code block uses inline token styles. Use the code-to-markup tool to generate new HTML.</p>
            </AccordionItem>
          </Accordion>
        </Section>

        {/* --- Promo CTA --- */}
        <Section variant="promo-cta">
          <div class="heading centered">
            <Heading level={2}>Start using our product today</Heading>
            <div class="button-group margin-paragraph centered">
              <Button variant="primary">Sign Up</Button>
              <Button variant="tertiary">Request a Demo</Button>
            </div>
          </div>
        </Section>
      </main>

      {/* --- Footer --- */}
      <Footer
        copyright={
          <Text size="s">
            © 2025 LoremIpsumInc<br/>
            By <a href="https://evilmartians.com" target="_blank">Evil Martians</a><br/>
            Built with <a href="#" target="_blank">LaunchKit</a>
          </Text>
        }
        linksColumn={
          <>
            <a href="pricing.html" class="ui s">Pricing</a>
            <a href="licenses.html" class="ui s">Licenses</a>
            <a href="https://mintlify.com" class="ui s" target="_blank">Docs ↗</a>
          </>
        }
        socialsColumn={
          <>
            <a href="https://github.com" class="icon-link ui s" target="_blank">
              <div class="fa-brands fa-github icon m color-accent"></div>
              <div class="pseudo-link">GitHub</div>
            </a>
            <a href="https://x.com" class="icon-link ui s" target="_blank">
              <div class="fa-brands fa-x-twitter icon m color-accent"></div>
              <div class="pseudo-link">X.com</div>
            </a>
          </>
        }
        legalLinks={
          <>
            <a href="#" class="ui s tertiary">Privacy Policy</a>
            <a href="#" class="ui s tertiary">Terms of Service</a>
            <a href="#" class="ui s tertiary">Cookie Policy</a>
          </>
        }
      />
    </PageShell>
  );
}
