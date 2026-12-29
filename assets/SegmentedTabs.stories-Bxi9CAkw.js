import{n as e}from"./chunk-zsgVPwQN.js";import{a as t,f as n,n as r,o as i,t as a}from"./coffee-DTne4SGB.js";import{t as o}from"./jsx-runtime-CM0gwDA6.js";var s,c,l,u;e((()=>{t(),r(),s=o(),c={title:`Tabs/SegmentedTabs`,component:n,tags:[`autodocs`]},l={render:function(e,t){let{Tabs:n,SegmentedTabsList:r,SegmentedTabsTrigger:o,TabsContent:c}=t.globals.profile===`coffee`?a:i;return(0,s.jsxs)(n,{defaultValue:`day`,children:[(0,s.jsxs)(r,{children:[(0,s.jsx)(o,{value:`day`,children:`Day`}),(0,s.jsx)(o,{value:`month`,children:`Month`})]}),(0,s.jsx)(c,{value:`day`,children:`Daily view`}),(0,s.jsx)(c,{value:`month`,children:`Monthly view`})]})}},u=[`Default`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: function Demo(args, context) {
    const { Tabs, SegmentedTabsList, SegmentedTabsTrigger, TabsContent } =
      context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <Tabs defaultValue="day">
        <SegmentedTabsList>
          <SegmentedTabsTrigger value="day">Day</SegmentedTabsTrigger>
          <SegmentedTabsTrigger value="month">Month</SegmentedTabsTrigger>
        </SegmentedTabsList>
        <TabsContent value="day">Daily view</TabsContent>
        <TabsContent value="month">Monthly view</TabsContent>
      </Tabs>
    )
  },
}`,...l.parameters?.docs?.source}}}}))();export{l as Default,u as __namedExportsOrder,c as default};