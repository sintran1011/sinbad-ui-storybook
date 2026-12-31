import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{a as n,n as r,o as i,t as a,w as o}from"./coffee-OzGVkF_d.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";import{n as c,r as l,t as u}from"./VariantGallery-BMFqaVCw.js";var d=t({Default:()=>m,States:()=>h,__namedExportsOrder:()=>g,default:()=>p}),f,p,m,h,g,_=e((()=>{n(),r(),l(),f=s(),p={title:`Select/Select`,component:o,tags:[`autodocs`]},m={render:function(e,t){let{Select:n,SelectTrigger:r,SelectValue:o,SelectContent:s,SelectItem:c}=t.globals.profile===`coffee`?a:i;return(0,f.jsxs)(n,{defaultValue:`active`,children:[(0,f.jsx)(r,{className:`w-48`,children:(0,f.jsx)(o,{placeholder:`Status`})}),(0,f.jsxs)(s,{children:[(0,f.jsx)(c,{value:`active`,children:`Active`}),(0,f.jsx)(c,{value:`paused`,children:`Paused`})]})]})}},h={render:function(e,t){let{Select:n,SelectTrigger:r,SelectValue:o,SelectContent:s,SelectItem:l}=t.globals.profile===`coffee`?a:i;return(0,f.jsx)(u,{children:[`placeholder`,`selected`,`small`,`disabled`].map(e=>(0,f.jsx)(c,{label:e,children:(0,f.jsxs)(n,{defaultValue:e===`placeholder`?void 0:`active`,disabled:e===`disabled`,children:[(0,f.jsx)(r,{size:e===`small`?`sm`:`default`,className:`w-32`,children:(0,f.jsx)(o,{placeholder:`Status`})}),(0,f.jsxs)(s,{children:[(0,f.jsx)(l,{value:`active`,children:`Active`}),(0,f.jsx)(l,{value:`paused`,children:`Paused`}),(0,f.jsx)(l,{value:`archived`,disabled:!0,children:`Archived`})]})]})},e))})}},g=[`Default`,`States`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}}}));_();export{m as Default,h as States,g as __namedExportsOrder,p as default,_ as n,d as t};