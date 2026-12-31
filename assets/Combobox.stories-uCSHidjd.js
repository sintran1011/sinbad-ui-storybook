import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{t as n}from"./react-CWGYqHWL.js";import{a as r,n as i,o as a,t as o,y as s}from"./coffee-BMbkrrZY.js";import{t as c}from"./jsx-runtime-CM0gwDA6.js";var l=t({Default:()=>f,__namedExportsOrder:()=>p,default:()=>d}),u,d,f,p,m=e((()=>{r(),i(),n(),u=c(),d={title:`Select/Combobox`,component:s,tags:[`autodocs`]},f={render:function(e,t){let{Combobox:n,ComboboxChips:r,ComboboxChipsInput:i,ComboboxContent:s,ComboboxList:c,ComboboxItem:l,ComboboxEmpty:d}=t.globals.profile===`coffee`?o:a;return(0,u.jsxs)(n,{items:[`Coffee`,`Tea`,`Water`],children:[(0,u.jsx)(r,{className:`max-w-xs`,children:(0,u.jsx)(i,{placeholder:`Search options`})}),(0,u.jsxs)(s,{children:[(0,u.jsx)(d,{children:`No results`}),(0,u.jsx)(c,{children:e=>(0,u.jsx)(l,{value:e,children:e},e)})]})]})}},p=[`Default`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}}}));m();export{f as Default,p as __namedExportsOrder,d as default,m as n,l as t};