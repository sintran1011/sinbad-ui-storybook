import{n as e}from"./chunk-zsgVPwQN.js";import{a as t,n,o as r,t as i,w as a}from"./coffee-DTne4SGB.js";import{t as o}from"./jsx-runtime-CM0gwDA6.js";import{n as s,r as c,t as l}from"./VariantGallery-DUoSns7V.js";var u,d,f,p,m;e((()=>{t(),n(),c(),u=o(),d={title:`Select/Select`,component:a,tags:[`autodocs`]},f={render:function(e,t){let{Select:n,SelectTrigger:a,SelectValue:o,SelectContent:s,SelectItem:c}=t.globals.profile===`coffee`?i:r;return(0,u.jsxs)(n,{defaultValue:`active`,children:[(0,u.jsx)(a,{className:`w-48`,children:(0,u.jsx)(o,{placeholder:`Status`})}),(0,u.jsxs)(s,{children:[(0,u.jsx)(c,{value:`active`,children:`Active`}),(0,u.jsx)(c,{value:`paused`,children:`Paused`})]})]})}},p={render:function(e,t){let{Select:n,SelectTrigger:a,SelectValue:o,SelectContent:c,SelectItem:d}=t.globals.profile===`coffee`?i:r;return(0,u.jsx)(l,{children:[`placeholder`,`selected`,`small`,`disabled`].map(e=>(0,u.jsx)(s,{label:e,children:(0,u.jsxs)(n,{defaultValue:e===`placeholder`?void 0:`active`,disabled:e===`disabled`,children:[(0,u.jsx)(a,{size:e===`small`?`sm`:`default`,className:`w-32`,children:(0,u.jsx)(o,{placeholder:`Status`})}),(0,u.jsxs)(c,{children:[(0,u.jsx)(d,{value:`active`,children:`Active`}),(0,u.jsx)(d,{value:`paused`,children:`Paused`}),(0,u.jsx)(d,{value:`archived`,disabled:!0,children:`Archived`})]})]})},e))})}},m=[`Default`,`States`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: function Demo(args, context) {
    const { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } =
      context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <Select defaultValue="active">
        <SelectTrigger className="w-48">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="active">Active</SelectItem>
          <SelectItem value="paused">Paused</SelectItem>
        </SelectContent>
      </Select>
    )
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } =
      context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        {(['placeholder', 'selected', 'small', 'disabled'] as const).map((state) => (
          <VariantSample key={state} label={state}>
            <Select
              defaultValue={state === 'placeholder' ? undefined : 'active'}
              disabled={state === 'disabled'}
            >
              <SelectTrigger size={state === 'small' ? 'sm' : 'default'} className="w-32">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="paused">Paused</SelectItem>
                <SelectItem value="archived" disabled>
                  Archived
                </SelectItem>
              </SelectContent>
            </Select>
          </VariantSample>
        ))}
      </VariantGallery>
    )
  },
}`,...p.parameters?.docs?.source}}}}))();export{f as Default,p as States,m as __namedExportsOrder,d as default};