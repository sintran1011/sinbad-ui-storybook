import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{a as n,f as r,n as i,o as a,t as o}from"./coffee-BMbkrrZY.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";var c=t({Default:()=>d,__namedExportsOrder:()=>f,default:()=>u}),l,u,d,f,p=e((()=>{n(),i(),l=s(),u={title:`Tabs/SegmentedTabs`,component:r,tags:[`autodocs`]},d={render:function(e,t){let{Tabs:n,SegmentedTabsList:r,SegmentedTabsTrigger:i,TabsContent:s}=t.globals.profile===`coffee`?o:a;return(0,l.jsxs)(n,{defaultValue:`day`,children:[(0,l.jsxs)(r,{children:[(0,l.jsx)(i,{value:`day`,children:`Day`}),(0,l.jsx)(i,{value:`month`,children:`Month`})]}),(0,l.jsx)(s,{value:`day`,children:`Daily view`}),(0,l.jsx)(s,{value:`month`,children:`Monthly view`})]})}},f=[`Default`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}}}));p();export{d as Default,f as __namedExportsOrder,u as default,p as n,c as t};