import{n as e}from"./chunk-zsgVPwQN.js";import{a as t,n,o as r,p as i,t as a}from"./coffee-DTne4SGB.js";import{t as o}from"./jsx-runtime-CM0gwDA6.js";var s,c,l,u,d;e((()=>{t(),n(),s=o(),c={title:`Tabs/BaseTabs`,component:i,tags:[`autodocs`],args:{options:[]}},l={render:function(e,t){let{BaseTabs:n}=t.globals.profile===`coffee`?a:r;return(0,s.jsx)(n,{options:[{value:`overview`,label:`Overview`,content:`Overview panel`},{value:`details`,label:`Details`,content:`Details panel`}]})}},u={render:function(e,t){let{BaseTabs:n}=t.globals.profile===`coffee`?a:r;return(0,s.jsx)(n,{listVariant:`line`,options:[{value:`overview`,label:`Overview`,content:`Overview panel`},{value:`details`,label:`Details`,content:`Details panel`},{value:`archive`,label:`Archive`,content:`Archived items`,disabled:!0}]})}},d=[`Default`,`LineAndDisabled`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}}}))();export{l as Default,u as LineAndDisabled,d as __namedExportsOrder,c as default};