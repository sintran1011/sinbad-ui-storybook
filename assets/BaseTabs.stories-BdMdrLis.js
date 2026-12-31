import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{a as n,n as r,o as i,p as a,t as o}from"./coffee-OzGVkF_d.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";var c=t({Default:()=>d,LineAndDisabled:()=>f,__namedExportsOrder:()=>p,default:()=>u}),l,u,d,f,p,m=e((()=>{n(),r(),l=s(),u={title:`Tabs/BaseTabs`,component:a,tags:[`autodocs`],args:{options:[]}},d={render:function(e,t){let{BaseTabs:n}=t.globals.profile===`coffee`?o:i;return(0,l.jsx)(n,{options:[{value:`overview`,label:`Overview`,content:`Overview panel`},{value:`details`,label:`Details`,content:`Details panel`}]})}},f={render:function(e,t){let{BaseTabs:n}=t.globals.profile===`coffee`?o:i;return(0,l.jsx)(n,{listVariant:`line`,options:[{value:`overview`,label:`Overview`,content:`Overview panel`},{value:`details`,label:`Details`,content:`Details panel`},{value:`archive`,label:`Archive`,content:`Archived items`,disabled:!0}]})}},p=[`Default`,`LineAndDisabled`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: function Demo(args, context) {
    const { BaseTabs } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <BaseTabs
        options={[
          { value: 'overview', label: 'Overview', content: 'Overview panel' },
          { value: 'details', label: 'Details', content: 'Details panel' },
        ]}
      />
    )
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { BaseTabs } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <BaseTabs
        listVariant="line"
        options={[
          { value: 'overview', label: 'Overview', content: 'Overview panel' },
          { value: 'details', label: 'Details', content: 'Details panel' },
          { value: 'archive', label: 'Archive', content: 'Archived items', disabled: true },
        ]}
      />
    )
  },
}`,...f.parameters?.docs?.source}}}}));m();export{d as Default,f as LineAndDisabled,p as __namedExportsOrder,u as default,m as n,c as t};