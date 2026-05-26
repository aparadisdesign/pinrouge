import { Helmet } from 'react-helmet-async';
import './About.css';

function About() {
  return (
    <>
      <Helmet>
        <title>Our Story — Pin Rouge | Four Generations in the North Maine Woods</title>
        <meta
          name="description"
          content="Pin Rouge is rooted in four generations of logging in northern Maine. Jim Desjardins Jr. of Soldier Pond turns salvage-harvested timber from the North Maine Woods into custom furniture and rough-sawn lumber."
        />
      </Helmet>

      <div className="about-container">
        <p className="section-label">Our Story</p>

        <div className="about-section">
          <div className="about-image">
            <img loading="lazy" src="/images/lifestyle-hero-rustic-live-edge-dining-table-group-entertaining.webp" alt="North Maine Woods near Fort Kent, where Desjardins Logging has operated for four generations" />
          </div>
          <div className="about-text">
            <h2 className="about-heading">Four Generations in the North Maine Woods</h2>
            <p>
              In the northernmost corner of Maine, just five miles south of Fort Kent on the Canadian
              border, lies Soldier Pond — home ground of the Desjardins family. For four
              generations, the Desjardins have logged the North Maine Woods, each generation
              passing its craft, its judgment, and its knowledge of the forest on to the next.
            </p>
            <p>
              Year after year, decade after decade, they have returned to the same forests —
              watching them grow, watching them change, and learning how to harvest them in
              ways that ensure they will still be there for the generation that follows.
            </p>
          </div>
        </div>

        <div className="about-section about-section-reverse">
          <div className="about-text">
            <h2 className="about-heading">Jim Desjardins Jr. — Born to the Woods</h2>
            <p>
              Jim started following his father into the forest in middle school. For years he
              watched — learning the pace of the work, the sound of a well-run chainsaw, the way
              a good logger reads a woodlot — before he was ever allowed to touch the equipment.
              Then came the day his father handed him the controls of the cable skidder and sent
              him a couple miles down the logging road to the next cut. That was the beginning of
              a 40-year career.
            </p>
            <p>
              After high school Jim logged full time. Within two years he had bought his own cable
              skidder and started Desjardins Logging. Over the decades that followed, the business
              grew to serve private landowners and the State of Maine's Public Lands Division.
              They briefly harvested for large commercial timber companies before deciding those
              operations "over-harvested" their lands. Today Desjardins Logging works exclusively
              with small woodlots where they can implement their own brand of sustainable forestry.
            </p>
          </div>
          <div className="about-image">
            <img loading="lazy" src="/images/lifestyle-hero-rustic-live-edge-dining-table-friends-brunch.webp" alt="Jim Desjardins Jr. operating a cable skidder in the northern Maine logging country" />
          </div>
        </div>

        <div className="about-section">
          <div className="about-image">
            <img loading="lazy" src="/images/product-photo-reclaimed-live-edge-dining-table-natural-finish-surface-grain-detail.webp" alt="Reclaimed pine grain detail — the character of wood from the North Maine Woods" />
          </div>
          <div className="about-text">
            <h2 className="about-heading">Logging with Conscience</h2>
            <p>
              The North Maine Woods have seen every era of logging technology — from buck saws,
              axes, and horses, to crawler tractors, to today's mechanized feller-bunchers,
              grapple skidders, and delimbers. Desjardins Logging has adapted with the times
              while never abandoning the past. Like a carpenter choosing the right tool for the
              job, Jim matches equipment to each woodlot: mechanized harvesters where they make
              sense, cable skidders and chainsaw felling where lower-impact work is called for.
            </p>
            <p>
              The philosophy is always the same: <strong>select harvesting only</strong>. Take the
              mature trees and the inferior trees; release the intermediate generation to thrive —
              much like weeding a garden to let the next crop grow. Much of the land managed by
              Desjardins Logging has seen a second harvest, the forest healthier for the careful
              stewardship of the first.
            </p>
          </div>
        </div>

        <div className="about-section about-section-reverse">
          <div className="about-text">
            <h2 className="about-heading">Reclaimed Lumber and the Birth of Pin Rouge</h2>
            <p>
              Sometimes nature has other plans. Wind storms, ice storms, wildfires, and insect
              infestations can devastate a forest in a season. When that happens, the only option
              is a salvage harvest — recover as much usable timber as possible before it is lost
              forever. But most large commercial mills won't take salvage wood. Their business is
              dimensional lumber; they only accept logs that meet strict specifications, and only
              one species at a time. A natural disaster doesn't discriminate by species.
            </p>
            <p>
              Rather than watch that timber go to biomass — chipped and burned to generate
              electricity and nothing more — Jim founded <strong>Pin Rouge</strong>. Through Pin Rouge,
              Desjardins Logging mills its own salvage and reclaimed timber into a full line of
              rough-sawn lumber and custom furniture. Every piece carries the story of the forest
              it came from: the North Maine Woods, logged with care across four generations.
            </p>
          </div>
          <div className="about-image">
            <img loading="lazy" src="/images/product-photo-reclaimed-coffee-table-natural-finish-a-frame-base-detail.webp" alt="Pin Rouge reclaimed lumber and custom furniture crafted from salvage-harvested North Maine Woods timber" />
          </div>
        </div>

        <div className="about-products">
          <h2 className="about-products-heading">What We Make</h2>
          <div className="about-products-grid">
            <div className="about-products-col">
              <h3>Custom Furniture</h3>
              <ul>
                <li>Dining tables</li>
                <li>Coffee tables</li>
                <li>End tables</li>
                <li>Benches</li>
                <li>Kitchen islands</li>
                <li>Countertops</li>
              </ul>
            </div>
            <div className="about-products-col">
              <h3>Rough-Sawn Lumber</h3>
              <ul>
                <li>Wall cladding</li>
                <li>Decorative ceiling beams</li>
                <li>Mantels</li>
                <li>Shelving</li>
                <li>Exterior siding</li>
                <li>Live-edge siding</li>
              </ul>
            </div>
          </div>
          <p className="about-products-note">
            All Pin Rouge products are made to order. Contact us to discuss your project.
          </p>
        </div>
      </div>
    </>
  );
}

export default About;
