
import { BasePageTemplate } from "@/shared/ui/BasePageTemplate";
import { TaskTabs } from "@/widgets/TaskTabs";


export default function Home() {
  return (
    <BasePageTemplate title="Tasks Page"><TaskTabs /></BasePageTemplate>
  );
}