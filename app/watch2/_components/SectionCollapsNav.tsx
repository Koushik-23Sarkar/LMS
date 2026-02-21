
import { Course } from "@/app/_lib/apiFetch";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

export const SectionCollapsNav = () => {
    const handleFetchCourse = async ()=>{
        const response = await Course.getACourse('7eda798c-33d4-47c2-8c47-3190514501b3')
        console.log(response);
    }
  return (
    <>
      <Button onClick={handleFetchCourse}>Fetch Course Data</Button>
    </>
  );
};
