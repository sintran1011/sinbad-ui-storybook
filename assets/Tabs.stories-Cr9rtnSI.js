import{n as e}from"./chunk-zsgVPwQN.js";import{a as t,m as n,n as r,o as i,t as a}from"./coffee-DTne4SGB.js";import{t as o}from"./jsx-runtime-CM0gwDA6.js";var s,c,l,u,d;e((()=>{t(),r(),s=o(),c={title:`Tabs/Tabs`,component:n,tags:[`autodocs`]},l={render:function(e,t){let{Tabs:n,TabsList:r,TabsTrigger:o,TabsContent:c}=t.globals.profile===`coffee`?a:i;return(0,s.jsxs)(n,{defaultValue:`overview`,children:[(0,s.jsxs)(r,{children:[(0,s.jsx)(o,{value:`overview`,children:`Overview`}),(0,s.jsx)(o,{value:`details`,children:`Details`})]}),(0,s.jsx)(c,{value:`overview`,children:`Overview content`}),(0,s.jsx)(c,{value:`details`,children:`Detail content`})]})}},u={render:function(e,t){let{Tabs:n,TabsList:r,TabsTrigger:o,TabsContent:c}=t.globals.profile===`coffee`?a:i;return(0,s.jsxs)(`div`,{className:`space-y-6`,children:[[`default`,`line`].map(e=>(0,s.jsxs)(`div`,{className:`space-y-2`,children:[(0,s.jsx)(`p`,{className:`text-sm text-muted-foreground`,children:e}),(0,s.jsxs)(n,{defaultValue:`overview`,children:[(0,s.jsxs)(r,{variant:e,children:[(0,s.jsx)(o,{value:`overview`,children:`Overview`}),(0,s.jsx)(o,{value:`details`,children:`Details`}),(0,s.jsx)(o,{disabled:!0,value:`archive`,children:`Archive`})]}),(0,s.jsx)(c,{value:`overview`,children:`Overview content`}),(0,s.jsx)(c,{value:`details`,children:`Detail content`})]})]},e)),(0,s.jsxs)(n,{orientation:`vertical`,defaultValue:`overview`,children:[(0,s.jsxs)(r,{children:[(0,s.jsx)(o,{value:`overview`,children:`Overview`}),(0,s.jsx)(o,{value:`details`,children:`Details`})]}),(0,s.jsx)(c,{value:`overview`,children:`Vertical overview`}),(0,s.jsx)(c,{value:`details`,children:`Vertical details`})]})]})}},d=[`Default`,`Variants`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: function Demo(args, context) {
    const { Tabs, TabsList, TabsTrigger, TabsContent } =
      context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="details">Details</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">Overview content</TabsContent>
        <TabsContent value="details">Detail content</TabsContent>
      </Tabs>
    )
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { Tabs, TabsList, TabsTrigger, TabsContent } =
      context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <div className="space-y-6">
        {(['default', 'line'] as const).map((variant) => (
          <div key={variant} className="space-y-2">
            <p className="text-sm text-muted-foreground">{variant}</p>
            <Tabs defaultValue="overview">
              <TabsList variant={variant}>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger disabled value="archive">
                  Archive
                </TabsTrigger>
              </TabsList>
              <TabsContent value="overview">Overview content</TabsContent>
              <TabsContent value="details">Detail content</TabsContent>
            </Tabs>
          </div>
        ))}
        <Tabs orientation="vertical" defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="details">Details</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">Vertical overview</TabsContent>
          <TabsContent value="details">Vertical details</TabsContent>
        </Tabs>
      </div>
    )
  },
}`,...u.parameters?.docs?.source}}}}))();export{l as Default,u as Variants,d as __namedExportsOrder,c as default};