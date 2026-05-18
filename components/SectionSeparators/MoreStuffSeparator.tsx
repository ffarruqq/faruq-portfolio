import SectionSeparator from "./SectionSeparator";

/**
 * MoreStuffSeparator
 *
 * Layout: [MORE STUFF I'VE DONE] [———————————— line ————————————]
 * Line draws right → left on page load.
 *
 * To change the label text, edit the `label` prop below.
 */
export default function MoreStuffSeparator() {
  return <SectionSeparator label="MORE STUFF I'VE DONE" textPosition="left" />;
}
