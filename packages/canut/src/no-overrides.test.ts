import type * as badge from './components/Badge/Badge.tsx'
import type * as bottomNav from './components/BottomNav/BottomNav.tsx'
import type * as bottomNavItem from './components/BottomNav/BottomNavItem.tsx'
import type * as breadcrumb from './components/Breadcrumb/Breadcrumb.tsx'
import type * as breadcrumbItem from './components/Breadcrumb/BreadcrumbItem.tsx'
import type * as button from './components/Button/Button.tsx'
import type * as card from './components/Card/Card.tsx'
import type * as cardDescription from './components/Card/CardDescription.tsx'
import type * as cardTitle from './components/Card/CardTitle.tsx'
import type * as checkbox from './components/Checkbox/Checkbox.tsx'
import type * as chipList from './components/ChipList/ChipList.tsx'
import type * as chipListItem from './components/ChipList/ChipListItem.tsx'
import type * as collapsible from './components/Collapsible/Collapsible.tsx'
import type * as dialog from './components/Dialog/Dialog.tsx'
import type * as drawer from './components/Drawer/Drawer.tsx'
import type * as emptyState from './components/EmptyState/EmptyState.tsx'
import type * as emptyStateDescription from './components/EmptyState/EmptyStateDescription.tsx'
import type * as emptyStateTitle from './components/EmptyState/EmptyStateTitle.tsx'
import type * as input from './components/Input/Input.tsx'
import type * as list from './components/List/List.tsx'
import type * as listItem from './components/List/ListItem.tsx'
import type * as loadingState from './components/LoadingState/LoadingState.tsx'
import type * as menu from './components/Menu/Menu.tsx'
import type * as menuItem from './components/Menu/MenuItem.tsx'
import type * as progress from './components/Progress/Progress.tsx'
import type * as radioGroup from './components/RadioGroup/RadioGroup.tsx'
import type * as radioOption from './components/RadioGroup/RadioOption.tsx'
import type * as scale from './components/Scale/Scale.tsx'
import type * as scaleItem from './components/Scale/ScaleItem.tsx'
import type * as segmentedControl from './components/SegmentedControl/SegmentedControl.tsx'
import type * as segmentedControlItem from './components/SegmentedControl/SegmentedControlItem.tsx'
import type * as select from './components/Select/Select.tsx'
import type * as separator from './components/Separator/Separator.tsx'
import type * as sidebar from './components/Sidebar/Sidebar.tsx'
import type * as sidebarFooter from './components/Sidebar/SidebarFooter.tsx'
import type * as sidebarItem from './components/Sidebar/SidebarItem.tsx'
import type * as spinner from './components/Spinner/Spinner.tsx'
import type * as switchControl from './components/Switch/Switch.tsx'
import type * as tab from './components/Tabs/Tab.tsx'
import type * as tabList from './components/Tabs/TabList.tsx'
import type * as tabPanel from './components/Tabs/TabPanel.tsx'
import type * as tabs from './components/Tabs/Tabs.tsx'
import type * as textarea from './components/Textarea/Textarea.tsx'
import type * as toast from './components/Toast/Toast.tsx'
import type * as toolbar from './components/Toolbar/Toolbar.tsx'
import type * as toolbarButton from './components/Toolbar/ToolbarButton.tsx'
import type * as tooltip from './components/Tooltip/Tooltip.tsx'
import type * as tree from './components/Tree/Tree.tsx'
import type * as treeItem from './components/Tree/TreeItem.tsx'

type Overrides = 'className' | 'style'

type Exports =
  | (typeof badge)[keyof typeof badge]
  | (typeof bottomNav)[keyof typeof bottomNav]
  | (typeof bottomNavItem)[keyof typeof bottomNavItem]
  | (typeof breadcrumb)[keyof typeof breadcrumb]
  | (typeof breadcrumbItem)[keyof typeof breadcrumbItem]
  | (typeof button)[keyof typeof button]
  | (typeof checkbox)[keyof typeof checkbox]
  | (typeof chipListItem)[keyof typeof chipListItem]
  | (typeof chipList)[keyof typeof chipList]
  | (typeof collapsible)[keyof typeof collapsible]
  | (typeof dialog)[keyof typeof dialog]
  | (typeof input)[keyof typeof input]
  | (typeof menu)[keyof typeof menu]
  | (typeof menuItem)[keyof typeof menuItem]
  | (typeof radioGroup)[keyof typeof radioGroup]
  | (typeof radioOption)[keyof typeof radioOption]
  | (typeof scale)[keyof typeof scale]
  | (typeof scaleItem)[keyof typeof scaleItem]
  | (typeof segmentedControl)[keyof typeof segmentedControl]
  | (typeof segmentedControlItem)[keyof typeof segmentedControlItem]
  | (typeof select)[keyof typeof select]
  | (typeof switchControl)[keyof typeof switchControl]
  | (typeof tooltip)[keyof typeof tooltip]
  | (typeof tree)[keyof typeof tree]
  | (typeof treeItem)[keyof typeof treeItem]
  | (typeof toolbar)[keyof typeof toolbar]
  | (typeof toolbarButton)[keyof typeof toolbarButton]
  | (typeof drawer)[keyof typeof drawer]
  | (typeof emptyState)[keyof typeof emptyState]
  | (typeof emptyStateDescription)[keyof typeof emptyStateDescription]
  | (typeof emptyStateTitle)[keyof typeof emptyStateTitle]
  | (typeof list)[keyof typeof list]
  | (typeof listItem)[keyof typeof listItem]
  | (typeof loadingState)[keyof typeof loadingState]
  | (typeof textarea)[keyof typeof textarea]
  | (typeof toast)[keyof typeof toast]
  | (typeof progress)[keyof typeof progress]
  | (typeof spinner)[keyof typeof spinner]
  | (typeof tab)[keyof typeof tab]
  | (typeof tabList)[keyof typeof tabList]
  | (typeof tabPanel)[keyof typeof tabPanel]
  | (typeof tabs)[keyof typeof tabs]
  | (typeof card)[keyof typeof card]
  | (typeof cardDescription)[keyof typeof cardDescription]
  | (typeof cardTitle)[keyof typeof cardTitle]
  | (typeof separator)[keyof typeof separator]
  | (typeof sidebar)[keyof typeof sidebar]
  | (typeof sidebarFooter)[keyof typeof sidebarFooter]
  | (typeof sidebarItem)[keyof typeof sidebarItem]

type AcceptingOverrides<Export> = Export extends (props: infer Props) => unknown
  ? Overrides & keyof Props extends never
    ? never
    : Export
  : never

const PUBLIC_COMPONENT = /^\.\/components\/(?<name>\w+)\/\k<name>\.tsx$/u

const componentFiles = Object.keys(import.meta.glob('./components/*/*.tsx'))
  .filter((file) => PUBLIC_COMPONENT.test(file))
  .toSorted()

const EXPECTED_COMPONENT_FILES = [
  './components/Badge/Badge.tsx',
  './components/BottomNav/BottomNav.tsx',
  './components/Breadcrumb/Breadcrumb.tsx',
  './components/Button/Button.tsx',
  './components/Card/Card.tsx',
  './components/Checkbox/Checkbox.tsx',
  './components/ChipList/ChipList.tsx',
  './components/Collapsible/Collapsible.tsx',
  './components/Dialog/Dialog.tsx',
  './components/Drawer/Drawer.tsx',
  './components/EmptyState/EmptyState.tsx',
  './components/Input/Input.tsx',
  './components/List/List.tsx',
  './components/LoadingState/LoadingState.tsx',
  './components/Menu/Menu.tsx',
  './components/Progress/Progress.tsx',
  './components/RadioGroup/RadioGroup.tsx',
  './components/Scale/Scale.tsx',
  './components/SegmentedControl/SegmentedControl.tsx',
  './components/Select/Select.tsx',
  './components/Separator/Separator.tsx',
  './components/Sidebar/Sidebar.tsx',
  './components/Spinner/Spinner.tsx',
  './components/Switch/Switch.tsx',
  './components/Tabs/Tabs.tsx',
  './components/Textarea/Textarea.tsx',
  './components/Toast/Toast.tsx',
  './components/Toolbar/Toolbar.tsx',
  './components/Tooltip/Tooltip.tsx',
  './components/Tree/Tree.tsx',
]

describe('canut components', () => {
  it('accept no className or style and are all covered by that check', () => {
    expect.hasAssertions()

    expectTypeOf<AcceptingOverrides<Exports>>().toBeNever()

    expect(componentFiles).toStrictEqual(EXPECTED_COMPONENT_FILES)
  })

  it('each have a story', () => {
    expect.hasAssertions()

    const stories = Object.keys(import.meta.glob('./components/*/*.stories.tsx')).toSorted()

    expect(stories).toStrictEqual(
      componentFiles.map((file) => file.replace('.tsx', '.stories.tsx')),
    )
  })

  it('have one Playground story each, with no story per variant', () => {
    expect.hasAssertions()

    const modules = Object.values(
      import.meta.glob<Record<string, unknown>>('./components/*/*.stories.tsx', { eager: true }),
    )

    expect(modules.map((storyModule) => Object.keys(storyModule).toSorted())).toStrictEqual(
      modules.map(() => ['Playground', 'default']),
    )
  })
})
