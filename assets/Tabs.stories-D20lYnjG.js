import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{a as n,m as r,n as i,o as a,t as o}from"./coffee-B5WoxL2u.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";var c=t({Default:()=>d,Variants:()=>f,__namedExportsOrder:()=>p,default:()=>u}),l,u,d,f,p,m=e((()=>{n(),i(),l=s(),u={title:`Tabs/Tabs`,component:r,tags:[`autodocs`]},d={render:function(e,t){let{Tabs:n,TabsList:r,TabsTrigger:i,TabsContent:s}=t.globals.profile===`coffee`?o:a;return(0,l.jsxs)(n,{defaultValue:`overview`,children:[(0,l.jsxs)(r,{children:[(0,l.jsx)(i,{value:`overview`,children:`Overview`}),(0,l.jsx)(i,{value:`details`,children:`Details`})]}),(0,l.jsx)(s,{value:`overview`,children:`Overview content`}),(0,l.jsx)(s,{value:`details`,children:`Detail content`})]})}},f={render:function(e,t){let{Tabs:n,TabsList:r,TabsTrigger:i,TabsContent:s}=t.globals.profile===`coffee`?o:a;return(0,l.jsxs)(`div`,{className:`space-y-6`,children:[[`default`,`line`].map(e=>(0,l.jsxs)(`div`,{className:`space-y-2`,children:[(0,l.jsx)(`p`,{className:`text-sm text-muted-foreground`,children:e}),(0,l.jsxs)(n,{defaultValue:`overview`,children:[(0,l.jsxs)(r,{variant:e,children:[(0,l.jsx)(i,{value:`overview`,children:`Overview`}),(0,l.jsx)(i,{value:`details`,children:`Details`}),(0,l.jsx)(i,{disabled:!0,value:`archive`,children:`Archive`})]}),(0,l.jsx)(s,{value:`overview`,children:`Overview content`}),(0,l.jsx)(s,{value:`details`,children:`Detail content`})]})]},e)),(0,l.jsxs)(n,{orientation:`vertical`,defaultValue:`overview`,children:[(0,l.jsxs)(r,{children:[(0,l.jsx)(i,{value:`overview`,children:`Overview`}),(0,l.jsx)(i,{value:`details`,children:`Details`})]}),(0,l.jsx)(s,{value:`overview`,children:`Vertical overview`}),(0,l.jsx)(s,{value:`details`,children:`Vertical details`})]})]})}},p=[`Default`,`Variants`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}}}));m();export{d as Default,f as Variants,p as __namedExportsOrder,u as default,m as n,c as t};