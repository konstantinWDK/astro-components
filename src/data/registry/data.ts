// src/data/registry/data.ts
import type { ComponentDoc } from './types';
import { source } from './sources';

export const data: ComponentDoc[] = [
  {
    slug: 'glass-table',
    name: 'Glass Data Table',
    description: 'A clean, translucent table for displaying structured data with sortable header styles.',
    category: 'data',
    tags: ['table', 'data', 'glass'],
    featured: true,
    code: source('data/GlassTable.astro'),
    usage: `<GlassTable>Content</GlassTable>`,
  },
  {
    slug: 'vertical-timeline',
    name: 'Vertical Timeline',
    description: 'Chronological list of events with a continuous vertical line and dot indicators.',
    category: 'data',
    tags: ['timeline', 'events', 'data'],
    code: source('data/VerticalTimeline.astro'),
    usage: `<VerticalTimeline>Content</VerticalTimeline>`,
  },
  {
    slug: 'stats-grid-dashboard',
    name: 'Metric Grid',
    description: 'High-density grid of key performance indicators for dashboards.',
    category: 'data',
    tags: ['stats', 'dashboard', 'data'],
    code: source('data/StatsGridDashboard.astro'),
    usage: `<StatsGridDashboard>Content</StatsGridDashboard>`,
  },
  {
    slug: 'accordion-group-glass',
    name: 'Glass Accordion',
    description: 'Expandable content sections with a subtle glass effect and smooth transitions.',
    category: 'data',
    tags: ['accordion', 'data', 'glass'],
    code: source('data/AccordionGroupGlass.astro'),
    usage: `<AccordionGroupGlass>Content</AccordionGroupGlass>`,
  },
  {
    slug: 'avatar-group-stack',
    name: 'Overlapping Avatars',
    description: 'A set of user avatars clustered together, perfect for ',
    category: 'data',
    tags: ['avatar', 'data', 'group'],
    code: source('data/AvatarGroupStack.astro'),
    usage: `<AvatarGroupStack>Content</AvatarGroupStack>`,
  },
  {
    slug: 'file-tree-view',
    name: 'File Tree Structure',
    description: 'A nested folder and file list hierarchy for representing directories.',
    category: 'data',
    tags: ['tree', 'data', 'files'],
    code: source('data/FileTreeView.astro'),
    usage: `<FileTreeView>Content</FileTreeView>`,
  },
  {
    slug: 'calendar-grid-view',
    name: 'Minimal Month Calendar',
    description: 'Compact calendar grid for event scheduling and date selection.',
    category: 'data',
    tags: ['calendar', 'data', 'grid'],
    code: source('data/CalendarGridView.astro'),
    usage: `<CalendarGridView>Content</CalendarGridView>`,
  },
  {
    slug: 'description-list-horiz',
    name: 'Data Key-Value List',
    description: 'Clean list for technical specifications or user details.',
    category: 'data',
    tags: ['data', 'list', 'details'],
    code: source('data/DescriptionListHoriz.astro'),
    usage: `<DescriptionListHoriz>Content</DescriptionListHoriz>`,
  },
  {
    slug: 'tag-cloud-data',
    name: 'Metric Tag Cloud',
    description: 'Visual group of tags or keywords for categorization.',
    category: 'data',
    tags: ['tags', 'cloud', 'data'],
    code: source('data/TagCloudData.astro'),
    usage: `<TagCloudData>Content</TagCloudData>`,
  },
  {
    slug: 'stepper-data-vertical',
    name: 'Vertical Steps',
    description: 'Visual path for multi-step data processes or wizards.',
    category: 'data',
    tags: ['steps', 'data', 'vertical'],
    code: source('data/StepperDataVertical.astro'),
    usage: `<StepperDataVertical>Content</StepperDataVertical>`,
  },
  {
    slug: 'rating-breakdown-bar',
    name: 'Rating Distribution',
    description: 'Bar graph breakdown of user ratings/reviews.',
    category: 'data',
    tags: ['rating', 'data', 'graph'],
    code: source('data/RatingBreakdownBar.astro'),
    usage: `<RatingBreakdownBar>Content</RatingBreakdownBar>`,
  },
  {
    slug: 'timeline-horiz-steps',
    name: 'Horizontal Timeline',
    description: 'Side-scrolling event tracker with distinct timestamps.',
    category: 'data',
    tags: ['timeline', 'horizontal', 'data'],
    code: source('data/TimelineHorizSteps.astro'),
    usage: `<TimelineHorizSteps>Content</TimelineHorizSteps>`,
  },
  {
    slug: 'price-compare-table',
    name: 'Comparison Table',
    description: 'Grid layout for comparing plan features side-by-side.',
    category: 'data',
    tags: ['table', 'pricing', 'compare'],
    code: source('data/PriceCompareTable.astro'),
    usage: `<PriceCompareTable>Content</PriceCompareTable>`,
  },
  {
    slug: 'user-directory-item',
    name: 'Directory Card',
    description: 'Compact row for listing users with avatar and online status.',
    category: 'data',
    tags: ['user', 'list', 'data'],
    code: source('data/UserDirectoryItem.astro'),
    usage: `<UserDirectoryItem>Content</UserDirectoryItem>`,
  },
  {
    slug: 'data-chips-group',
    name: 'Filter Chips List',
    description: 'Group of interactive chips for data filtering.',
    category: 'data',
    tags: ['chips', 'filter', 'data'],
    code: source('data/DataChipsGroup.astro'),
    usage: `<DataChipsGroup>Content</DataChipsGroup>`,
  },
  {
    slug: 'sparkline-stat-card',
    name: 'Metric with Sparkline',
    description: 'Data card showing target metric and a miniature trend graph.',
    category: 'data',
    tags: ['graph', 'stat', 'data'],
    code: source('data/SparklineStatCard.astro'),
    usage: `<SparklineStatCard>Content</SparklineStatCard>`,
  },
  {
    slug: 'progress-list-small',
    name: 'Minimal Progress List',
    description: 'Set of progress bars labels for small dashboards.',
    category: 'data',
    tags: ['progress', 'data', 'stat'],
    code: source('data/ProgressListSmall.astro'),
    usage: `<ProgressListSmall>Content</ProgressListSmall>`,
  },
  {
    slug: 'tree-item-interactive',
    name: 'Expandable Row',
    description: 'List item that toggles visible child data on click.',
    category: 'data',
    tags: ['tree', 'interactive', 'data'],
    code: source('data/TreeItemInteractive.astro'),
    usage: `<TreeItemInteractive>Content</TreeItemInteractive>`,
  },
  {
    slug: 'key-value-pill-group',
    name: 'Metadata Pill List',
    description: 'Dense grouping of status metadata for entities.',
    category: 'data',
    tags: ['metadata', 'pills', 'data'],
    code: source('data/KeyValuePillGroup.astro'),
    usage: `<KeyValuePillGroup>Content</KeyValuePillGroup>`,
  },
  {
    slug: 'gantt-chart-minimal',
    name: 'Gantt Timeline UI',
    description: 'Simplified bar-based timeline for project schedules.',
    category: 'data',
    tags: ['gantt', 'project', 'data'],
    code: source('data/GanttChartMinimal.astro'),
    usage: `<GanttChartMinimal>Content</GanttChartMinimal>`,
  },
  {
    slug: 'metric-comparison-row',
    name: 'Metric Comparison Row',
    description: 'Compact horizontal metric row comparing Current vs Previous periods or A/B performance with ratio progress bars.',
    category: 'data',
    tags: ["data","metric","comparison","kpi","analytics"],
    featured: true,
    code: source('data/MetricComparisonRow.astro'),
    usage: `<MetricComparisonRow label="Conversion Rate" currentValue="4.82%" previousValue="3.15%" change="+53.0%" />`,
  },
  {
    slug: 'activity-heatmap-grid',
    name: 'Activity Heatmap Grid',
    description: 'GitHub-styled commit/activity frequency matrix visualizing contribution density across days and weeks.',
    category: 'data',
    tags: ["data","heatmap","activity","github","matrix"],
    featured: true,
    code: source('data/ActivityHeatmapGrid.astro'),
    usage: `<ActivityHeatmapGrid title="Contribution Activity" weeks={16} />`,
  },
  {
    slug: 'status-timeline-feed',
    name: 'Status Timeline Feed',
    description: 'Rich operational audit and incident log timeline feed with status color badges, author tags, and relative timestamps.',
    category: 'data',
    tags: ["data","timeline","status","audit","feed"],
    featured: false,
    code: source('data/StatusTimelineFeed.astro'),
    usage: `<StatusTimelineFeed events={[{ title: 'Deployment Success', timestamp: '10m ago', status: 'success', description: 'Production bundle compiled with 0 errors.' }]} />`,
  },
  {
    slug: 'sortable-table',
    name: 'Sortable Table',
    description: 'Data table with click-to-sort columns announced through aria-sort, natural ordering for text and numbers, and a focusable scroll region on small screens.',
    category: 'data',
    tags: ["data","table","sort","a11y"],
    featured: true,
    code: source('data/SortableTable.astro'),
    usage: `<SortableTable caption="Projects" sortKey="budget" sortDir="desc" columns={[{ key: 'name', label: 'Project', sortable: true }, { key: 'budget', label: 'Budget', sortable: true, align: 'end' }]} rows={[{ name: 'Atlas', budget: 18400 }, { name: 'Docs', budget: 5600 }]} />`,
  },
  {
    slug: 'avatar',
    name: 'Avatar',
    description: "User picture with an initials fallback coloured from the name, presence dot, ring and corner badge in five sizes.",
    category: 'data',
    tags: ["data", "avatar", "user", "presence"],
    featured: true,
    code: source('data/Avatar.astro'),
    usage: `---
import { Avatar } from 'astro-component-kit';
---

<Avatar name="Marta Ruiz" status="online" />
<Avatar name="Leo Park" src="/me.jpg" size="lg" variant="primary" badge={3} />`,
  },
  {
    slug: 'list-item',
    name: 'List Item',
    description: "Row for settings, inboxes and directories with media, title, description, meta and a trailing action, or a whole-row link.",
    category: 'data',
    tags: ["data", "list", "item", "row", "settings"],
    featured: true,
    code: source('data/ListItem.astro'),
    usage: `---
import { ListItem } from 'astro-component-kit';
---

<ListItem title="Two-factor authentication" action="Enable" />
<ListItem title="Billing" description="Visa ending 4242" icon="card" href="/billing" />`,
  },
  {
    slug: 'price-tag',
    name: 'Price Tag',
    description: "Locale-aware price with currency, compare-at price and discount badge, billing period and a note, read correctly by screen readers.",
    category: 'data',
    tags: ["data", "price", "currency", "ecommerce", "pricing"],
    featured: true,
    code: source('data/PriceTag.astro'),
    usage: `---
import { PriceTag } from 'astro-component-kit';
---

<PriceTag amount={79} compareAt={99} period="month" />
<PriceTag amount={24.5} currency="USD" locale="en-US" period="" from />`,
  },
  {
    slug: 'collapsible',
    name: 'Collapsible',
    description: "Single show/hide region on native details/summary with different open and closed labels and a smooth height animation.",
    category: 'data',
    tags: ["data", "collapsible", "disclosure", "details"],
    featured: true,
    code: source('data/Collapsible.astro'),
    usage: `---
import { Collapsible } from 'astro-component-kit';
---

<Collapsible title="Show build settings" openTitle="Hide build settings">
  <p>Build command: npm run build</p>
</Collapsible>`,
  },
  {
    slug: 'video-player',
    name: 'Video Player',
    description: "Native video with a themeable control bar: big play button, seek bar, speed, mute, fullscreen, captions and keyboard shortcuts.",
    category: 'data',
    tags: ["data", "video", "player", "media", "controls"],
    featured: true,
    code: source('data/VideoPlayer.astro'),
    usage: `---
import { VideoPlayer } from 'astro-component-kit';
---

<VideoPlayer src="/videos/tour.mp4" poster="/videos/tour.jpg" title="Product tour" />`,
  },
];
