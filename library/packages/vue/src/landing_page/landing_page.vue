<template>
  <PageShell theme="light"
    ><Navbar
      :links="
        <>
          <a href=&quot;pricing.html&quot; class=&quot;nav-link&quot;>
            Pricing
          </a>
          <a href=&quot;https://mintlify.com&quot; class=&quot;nav-link&quot;>
            Docs ↗
          </a>
          <a href=&quot;https://substack.com&quot; class=&quot;nav-link&quot;>
            Blog ↗
          </a>
          <a href=&quot;https://wellfound.com&quot; class=&quot;nav-link&quot;>
            Careers ↗
          </a>
        </>
      "
      :actions="
        <>
          <Button
            href=&quot;#&quot;
            variant=&quot;tertiary&quot;
            size=&quot;compact&quot;
          >
            Sign In
          </Button>
          <Button
            href=&quot;#&quot;
            variant=&quot;primary&quot;
            size=&quot;compact&quot;
          >
            Sign Up
          </Button>
        </>
      "
    ></Navbar>
    <main>
      <Section
        ><div class="heading hero centered">
          <Eyebrow href="#">Version 2.0 released!</Eyebrow
          ><Heading align="center" :level="1">
            Free template for devtool landing pages </Heading
          ><Text size="m" variant="secondary" align="center">
            Use this template to launch a landing page for your next developer
            tool or open-source project.
          </Text>
          <div class="button-group margin-paragraph centered">
            <Button variant="primary">Sign Up</Button
            ><Button variant="tertiary">Request a Demo</Button>
          </div>
        </div>
        <Container size="wide"
          ><Placeholder
            width="1178px"
            height="702px"
            text="Main screenshot"
          ></Placeholder></Container></Section
      ><Section
        ><Text size="l" weight="bold" align="center">
          Trusted by fast-growing companies worldwide
        </Text>
        <div class="clients-container">
          <Placeholder
            width="110px"
            height="110px"
            text="Client 1"
          ></Placeholder
          ><Placeholder
            width="110px"
            height="110px"
            text="Client 2"
          ></Placeholder
          ><Placeholder
            width="110px"
            height="110px"
            text="Client 3"
          ></Placeholder
          ><Placeholder
            width="110px"
            height="110px"
            text="Client 4"
          ></Placeholder></div></Section
      ><Section
        ><div class="heading">
          <Heading :level="2" :noMargin="true">Feature showcase blocks</Heading
          ><Text variant="secondary">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            varius enim in eros.
          </Text>
        </div>
        <Grid
          ><FeatureCard
            title="Feature 1"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros."
          ></FeatureCard></Grid
        ><Grid columns="2"
          ><FeatureCard
            title="Feature 2"
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
          ></FeatureCard
          ><FeatureCard
            title="Feature 3"
            description="Suspendisse varius enim in eros elementum tristique."
          ></FeatureCard></Grid
        ><Grid columns="3"
          ><FeatureCard
            title="Feature 4"
            description="Short description here."
          ></FeatureCard
          ><FeatureCard
            title="Feature 5"
            description="Medium description here."
          ></FeatureCard
          ><FeatureCard
            title="Feature 6"
            description="Short description here."
          ></FeatureCard></Grid></Section
      ><Section
        ><div class="heading centered">
          <Heading :level="2" :noMargin="true">Cards with icons</Heading
          ><Text variant="secondary"
            >Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Text
          >
        </div>
        <div class="cards-with-icons-container">
          <IconCard
            layout="horizontal"
            iconClass="fa-regular fa-gem"
            title="Lorem ipsum dolor"
            description="Suspendisse varius enim in eros elementum tristique."
          ></IconCard
          ><IconCard
            layout="horizontal"
            iconClass="fa-solid fa-heart"
            title="Suspendisse varius"
            description="Suspendisse varius enim in eros elementum tristique."
          ></IconCard
          ><IconCard
            layout="horizontal"
            iconClass="fa-regular fa-star"
            title="Duis cursus"
            description="Suspendisse varius enim in eros elementum tristique."
          ></IconCard></div></Section
      ><Section
        ><div class="heading">
          <Heading :level="2" :noMargin="true"
            >Block with one big image and CTA</Heading
          ><Text variant="secondary"
            >Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Text
          >
          <div class="button-group margin-paragraph">
            <Button variant="secondary">Request a Demo</Button>
          </div>
        </div>
        <Container size="wide"
          ><Placeholder
            width="100%"
            height="80vh"
            text="Main screenshot"
          ></Placeholder></Container></Section
      ><Section
        ><Grid columns="1/2-1" gap="xl"
          ><div class="heading">
            <Heading :level="2" :noMargin="true"
              >Description and a code block</Heading
            ><Text variant="secondary">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis
              cursus, mi quis viverra ornare.
            </Text>
          </div>
          <div class="card-code-block dark">
            <pre
              class="shiki github-dark-default"
              :style="{
                margin: '0px',
                color: '#e6edf3',
              }"
            ><code    ><span class="line"   ><span  :style="{
color: '#8B949E'
}"  ># lefthook.yml</span></span><span class="line"   ><span  :style="{
color: '#7EE787'
}"  >commit-msg</span><span  :style="{
color: '#E6EDF3'
}"  >:</span></span></code></pre>
          </div></Grid
        ></Section
      ><Section
        ><div class="heading centered">
          <Heading :level="2" :noMargin="true">FAQ</Heading
          ><Text variant="secondary">Lorem ipsum dolor sit amet.</Text>
        </div>
        <Accordion
          ><AccordionItem title="How do I use this template?"
            ><p>
              First, clone the template to your account. Then, decide which
              blocks make sense for your landing and delete the rest.
            </p></AccordionItem
          ><AccordionItem title="How do I adjust the color theme?"
            ><p>
              You can update the color theme in two ways: Switching between
              light and dark modes, or editing CSS variables.
            </p></AccordionItem
          ><AccordionItem title="How can I update the code block?"
            ><p>
              The code block uses inline token styles. Use the code-to-markup
              tool to generate new HTML.
            </p></AccordionItem
          ></Accordion
        ></Section
      ><Section variant="promo-cta"
        ><div class="heading centered">
          <Heading :level="2">Start using our product today</Heading>
          <div class="button-group margin-paragraph centered">
            <Button variant="primary">Sign Up</Button
            ><Button variant="tertiary">Request a Demo</Button>
          </div>
        </div></Section
      >
    </main>
    <Footer
      :copyright="
        <Text size=&quot;s&quot;>
          © 2025 LoremIpsumInc
          <br />
          By{&quot; &quot;}
          <a
            href=&quot;https://evilmartians.com&quot;
            target=&quot;_blank&quot;
          >
            Evil Martians
          </a>
          <br />
          Built with{&quot; &quot;}
          <a href=&quot;#&quot; target=&quot;_blank&quot;>
            LaunchKit
          </a>
        </Text>
      "
      :linksColumn="
        <>
          <a href=&quot;pricing.html&quot; class=&quot;ui s&quot;>
            Pricing
          </a>
          <a href=&quot;licenses.html&quot; class=&quot;ui s&quot;>
            Licenses
          </a>
          <a
            href=&quot;https://mintlify.com&quot;
            class=&quot;ui s&quot;
            target=&quot;_blank&quot;
          >
            Docs ↗
          </a>
        </>
      "
      :socialsColumn="
        <>
          <a
            href=&quot;https://github.com&quot;
            class=&quot;icon-link ui s&quot;
            target=&quot;_blank&quot;
          >
            <div class=&quot;fa-brands fa-github icon m color-accent&quot;></div>
            <div class=&quot;pseudo-link&quot;>GitHub</div>
          </a>
          <a
            href=&quot;https://x.com&quot;
            class=&quot;icon-link ui s&quot;
            target=&quot;_blank&quot;
          >
            <div class=&quot;fa-brands fa-x-twitter icon m color-accent&quot;></div>
            <div class=&quot;pseudo-link&quot;>X.com</div>
          </a>
        </>
      "
      :legalLinks="
        <>
          <a href=&quot;#&quot; class=&quot;ui s tertiary&quot;>
            Privacy Policy
          </a>
          <a href=&quot;#&quot; class=&quot;ui s tertiary&quot;>
            Terms of Service
          </a>
          <a href=&quot;#&quot; class=&quot;ui s tertiary&quot;>
            Cookie Policy
          </a>
        </>
      "
    ></Footer
  ></PageShell>
</template>

<script lang="ts">
import { defineComponent } from "vue";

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
  Footer,
  Placeholder,
} from "../index";

export default defineComponent({
  name: "landing-page",
  components: {
    PageShell: PageShell,
    Navbar: Navbar,
    Button: Button,
    Section: Section,
    Eyebrow: Eyebrow,
    Heading: Heading,
    Text: Text,
    Container: Container,
    Placeholder: Placeholder,
    Grid: Grid,
    FeatureCard: FeatureCard,
    IconCard: IconCard,
    Accordion: Accordion,
    AccordionItem: AccordionItem,
    Footer: Footer,
  },
});
</script>