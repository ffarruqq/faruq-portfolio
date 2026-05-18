import SectionSeparator from "./SectionSeparator";

/**
 * SelectedWorkSeparator
 *
 * Layout: [——————————— line ———————————] [SELECTED WORK]
 * Line draws left → right on page load.
 *
 * To change the label text, edit the `label` prop below.
 */
export default function SelectedWorkSeparator() {
  return <SectionSeparator label="SELECTED WORK" textPosition="right" />;
}
