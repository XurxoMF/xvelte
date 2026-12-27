<script lang="ts">
	import { parseMarkdown } from "../../../src/lib/hooks/use-markdown.svelte.js";
	import * as Alert from "../../../src/lib/components/alert/index.js";
	import * as AspectRatio from "../../../src/lib/components/aspect-ratio/index.js";
	import * as Attachment from "../../../src/lib/components/attachment/index.js";
	import * as Avatar from "../../../src/lib/components/avatar/index.js";
	import * as Badge from "../../../src/lib/components/badge/index.js";
	import * as Bubble from "../../../src/lib/components/bubble/index.js";
	import * as ButtonGroup from "../../../src/lib/components/button-group/index.js";
	import * as Card from "../../../src/lib/components/card/index.js";
	import * as CodeBlock from "../../../src/lib/components/code-block/index.js";
	import * as Empty from "../../../src/lib/components/empty/index.js";
	import * as Item from "../../../src/lib/components/item/index.js";
	import * as Kbd from "../../../src/lib/components/kbd/index.js";
	import * as List from "../../../src/lib/components/list/index.js";
	import * as Markdown from "../../../src/lib/components/markdown/index.js";
	import * as Marker from "../../../src/lib/components/marker/index.js";
	import * as Message from "../../../src/lib/components/message/index.js";
	import * as Progress from "../../../src/lib/components/progress/index.js";
	import * as QRCode from "../../../src/lib/components/qr-code/index.js";
	import * as Separator from "../../../src/lib/components/separator/index.js";
	import * as Skeleton from "../../../src/lib/components/skeleton/index.js";
	import * as Spinner from "../../../src/lib/components/spinner/index.js";
	import * as StatusDot from "../../../src/lib/components/status-dot/index.js";
	import * as Table from "../../../src/lib/components/table/index.js";
	import * as Timeline from "../../../src/lib/components/timeline/index.js";
	import * as Trace from "../../../src/lib/components/trace/index.js";
	import * as Typography from "../../../src/lib/components/typography/index.js";
	import { LocalizationProvider } from "../../../src/lib/localization/index.js";

	const ast = parseMarkdown(
		[
			"# Guide",
			"",
			"Visit [docs](/docs) or [unsafe](javascript:alert%281%29).",
			"",
			"> [!TIP]",
			"> Keep going.",
			"",
			"3. First",
			"4. Second",
			"",
			"See note[^note].",
			"",
			"[^note]: Footnote text.",
			"",
			'<div onclick="alert(1)"><script>alert(1)</scr' + "ipt><b>Allowed bold</b></div>"
		].join("\n")
	);
	const referenceAst = parseMarkdown(
		[
			"Read [the handbook][guide] and see ![Map][map].",
			"",
			"First note[^shared], second note[^shared].",
			"",
			"Direct note[^direct].",
			"",
			"- [x] Prepared",
			"- [ ] Reviewed",
			"",
			"| Stage | Total |",
			"| :---- | ----: |",
			"| Build |     3 |",
			"",
			"[guide]: /handbook",
			"[map]: /map.png",
			"[^shared]: Shared note. It references another note[^nested].",
			"[^nested]: Nested note.",
			"[^direct]: Direct note text.",
			"[^unused]: Unused note text.",
			"",
			'<div data-example="enabled">Example markup</div>'
		].join("\n")
	);
	const codeAst = parseMarkdown(
		[
			"# Command example",
			"",
			"~~Previous command~~",
			"",
			"[Call](tel:+34612345678) or [write](mailto:hello@example.test).",
			"",
			"![Unavailable map](file:///map.png)",
			"",
			"```text",
			"first line",
			"",
			"last line",
			"```"
		].join("\n")
	);
	let calls = $state(0);
</script>

<section id="markdown-test"><Markdown.Root {ast} /></section>

<section id="feedback-test">
	<Alert.Root variant="warning">
		<Alert.Title>Warning</Alert.Title><Alert.Description>Take care</Alert.Description>
		<Alert.Action><button type="button" id="alert-action" onclick={() => calls++}>Acknowledge</button></Alert.Action>
	</Alert.Root>
	<Progress.Root id="determinate" value={15} max={60} aria-label="Upload" />
	<Progress.Root id="indeterminate" value={null} aria-label="Pending upload" />
	<LocalizationProvider locale="gl" messages={{ xvelte_lucky_cedar_load: () => "Cargando" }}>
		<Spinner.Root id="localized-spinner" />
	</LocalizationProvider>
	<Spinner.Root id="decorative-spinner" role="presentation" />
	<StatusDot.Root id="live-dot" variant="success" pulse />
	<Skeleton.Root id="placeholder" aria-hidden="true" />
</section>

<section id="table-test">
	<Table.Root>
		<Table.Caption>Open work</Table.Caption>
		<Table.Header><Table.Row><Table.Head scope="col">Task</Table.Head></Table.Row></Table.Header>
		<Table.Body><Table.Row><Table.Cell>Build</Table.Cell></Table.Row></Table.Body>
		<Table.Footer><Table.Row><Table.Cell>1 total</Table.Cell></Table.Row></Table.Footer>
	</Table.Root>
	<List.Root id="ordered" variant="ordered" start={4} reversed type="A"><List.Item>Item</List.Item></List.Root>
	<List.Root id="unordered" start={4}><List.Item>Another item</List.Item></List.Root>
	<Separator.Root orientation="vertical" decorative={false} />
	<Kbd.Group><Kbd.Key>Ctrl</Kbd.Key><Kbd.Key>K</Kbd.Key></Kbd.Group>
</section>

<Card.Root id="card">
	<Card.Header><Card.Title>Project</Card.Title><Card.Description>Description</Card.Description></Card.Header>
	<Card.Content><Typography.P>Summary</Typography.P><Badge.Root>Draft</Badge.Root></Card.Content>
	<Card.Footer><Typography.Link href="/project">Open project</Typography.Link></Card.Footer>
</Card.Root>
<Empty.Root id="empty">
	<Empty.Header>
		<Empty.Media>?</Empty.Media><Empty.Title>No records</Empty.Title><Empty.Description>Add a record to start</Empty.Description>
	</Empty.Header>
	<Empty.Content><button type="button" id="empty-action" onclick={() => calls++}>Add</button></Empty.Content>
</Empty.Root>
<Item.Group>
	<Item.Root>
		<Item.Content><Item.Title>Work item</Item.Title><Item.Description>Delivery</Item.Description></Item.Content>
		<Item.Actions><button type="button" id="item-action" onclick={() => calls++}>Edit</button></Item.Actions>
	</Item.Root>
</Item.Group>
<ButtonGroup.Root orientation="vertical"><ButtonGroup.Text>Actions</ButtonGroup.Text><ButtonGroup.Separator /></ButtonGroup.Root>

<Message.Group>
	<Message.Root>
		<Message.Avatar><Avatar.Root><Avatar.Fallback>JD</Avatar.Fallback></Avatar.Root></Message.Avatar>
		<Message.Content>
			<Message.Header>Jamie</Message.Header>
			<Bubble.Root align="end"><Bubble.Content>Sent message</Bubble.Content></Bubble.Root>
			<Message.Footer>Delivered</Message.Footer>
		</Message.Content>
	</Message.Root>
</Message.Group>
<Attachment.Group>
	<Attachment.Root state="uploading">
		<Attachment.Media>PDF</Attachment.Media>
		<Attachment.Content><Attachment.Title>Review.pdf</Attachment.Title><Attachment.Description>2 KB</Attachment.Description></Attachment.Content>
		<Attachment.Actions><Attachment.Trigger id="attachment-action" onclick={() => calls++}>Open file</Attachment.Trigger></Attachment.Actions>
	</Attachment.Root>
</Attachment.Group>
<Marker.Root>
	{#snippet child({ props })}<a href="#preview" {...props}>Preview marker</a>{/snippet}
</Marker.Root>

<Timeline.Root>
	<Timeline.Item>
		<Timeline.Separator /><Timeline.Content>
			<Timeline.Title>Started</Timeline.Title><Timeline.Date>Monday</Timeline.Date><Timeline.Description>Initial work</Timeline.Description>
		</Timeline.Content>
	</Timeline.Item>
</Timeline.Root>
<Trace.Root>
	<Trace.Collapsible>
		<Trace.CollapsibleTrigger id="trace-trigger">Build trace</Trace.CollapsibleTrigger>
		<Trace.CollapsibleContent>
			<Trace.Line status="error"><Trace.Title>Failed step</Trace.Title><Trace.Description>Try again</Trace.Description></Trace.Line>
		</Trace.CollapsibleContent>
	</Trace.Collapsible>
</Trace.Root>

<AspectRatio.Root id="preview" ratio={2}><span>Preview</span></AspectRatio.Root>
<QRCode.Root value="https://example.test/" size={128} margin={3} color="#123456" logo="/logo.svg" />

<CodeBlock.Root size="sm">
	<CodeBlock.Header>
		<CodeBlock.Title>example.ts</CodeBlock.Title><CodeBlock.Actions><CodeBlock.CopyButton id="copy-code" value="const n = 1;" /></CodeBlock.Actions>
	</CodeBlock.Header>
	<CodeBlock.Content><CodeBlock.Line code="const n = 1;" /></CodeBlock.Content>
</CodeBlock.Root>
<output>{calls}</output>

<section id="markdown-references"><Markdown.Root ast={referenceAst} /></section>
<section id="markdown-trusted"><Markdown.Root ast={referenceAst} html="trusted" leadingIntroduction={false} /></section>
<section id="markdown-code"><Markdown.Root ast={codeAst} showCopyButton={false} /></section>
