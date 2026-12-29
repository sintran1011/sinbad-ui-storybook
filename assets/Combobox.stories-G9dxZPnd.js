import{n as e}from"./chunk-zsgVPwQN.js";import{t}from"./react-CWGYqHWL.js";import{a as n,n as r,o as i,t as a,y as o}from"./coffee-DTne4SGB.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";var c,l,u,d;e((()=>{n(),r(),t(),c=s(),l={title:`Select/Combobox`,component:o,tags:[`autodocs`]},u={render:function(e,t){let{Combobox:n,ComboboxChips:r,ComboboxChipsInput:o,ComboboxContent:s,ComboboxList:l,ComboboxItem:u,ComboboxEmpty:d}=t.globals.profile===`coffee`?a:i;return(0,c.jsxs)(n,{items:[`Coffee`,`Tea`,`Water`],children:[(0,c.jsx)(r,{className:`max-w-xs`,children:(0,c.jsx)(o,{placeholder:`Search options`})}),(0,c.jsxs)(s,{children:[(0,c.jsx)(d,{children:`No results`}),(0,c.jsx)(l,{children:e=>(0,c.jsx)(u,{value:e,children:e},e)})]})]})}},d=[`Default`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: function Demo(args, context) {
    const {
      Combobox,
      ComboboxChips,
      ComboboxChipsInput,
      ComboboxContent,
      ComboboxList,
      ComboboxItem,
      ComboboxEmpty,
    } = context.globals.profile === 'coffee' ? Coffee : Trading
    const options = ['Coffee', 'Tea', 'Water']
    return (
      <Combobox items={options}>
        <ComboboxChips className="max-w-xs">
          <ComboboxChipsInput placeholder="Search options" />
        </ComboboxChips>
        <ComboboxContent>
          <ComboboxEmpty>No results</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    )
  },
}`,...u.parameters?.docs?.source}}}}))();export{u as Default,d as __namedExportsOrder,l as default};