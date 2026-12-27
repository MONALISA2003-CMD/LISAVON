import { Button, PageHeading } from "@/components/ui";
export default function NotFound() {
  return <><PageHeading label="404" title="Page not found">The page may have moved or the address may be incorrect.</PageHeading>
    <div className="wrap page-body"><Button href="/">Return home</Button></div></>;
}
