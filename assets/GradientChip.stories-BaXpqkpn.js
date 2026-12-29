import{n as e,o as t}from"./chunk-zsgVPwQN.js";import{t as n}from"./react-CWGYqHWL.js";import{Bt as r,a as i,n as a,o,t as s}from"./coffee-DTne4SGB.js";import{t as c}from"./jsx-runtime-CM0gwDA6.js";import{n as l,r as u,t as d}from"./VariantGallery-DUoSns7V.js";var f,p,m,h,g,_,v,y,b,x;e((()=>{i(),a(),f=t(n(),1),u(),p=c(),m=[`blue`,`ocean`,`orange`,`sunset`,`green`,`emerald`,`purple`,`royal`,`pink`,`rose`,`amber`,`gold`,`slate`,`midnight`,`cyan`,`neon`,`red`,`indigo`,`sky`,`teal`],h=[`sm`,`md`,`lg`],g={title:`Badge/GradientChip`,component:r,tags:[`autodocs`],argTypes:{color:{control:`select`,options:m},size:{control:`select`,options:h}}},_={args:{text:`Premium`,color:`blue`},render:function(e,t){let{GradientChip:n}=t.globals.profile===`coffee`?s:o;return(0,p.jsx)(n,{...e})}},v={args:{text:`Premium`,color:`blue`},render:function(e,t){let{GradientChip:n}=t.globals.profile===`coffee`?s:o;return(0,p.jsx)(`div`,{className:`flex flex-wrap items-center gap-3`,children:m.map(e=>(0,p.jsx)(n,{text:e,color:e},e))})}},y={args:{text:`Premium`,color:`blue`},render:function(e,t){let{GradientChip:n}=t.globals.profile===`coffee`?s:o;return(0,p.jsx)(d,{children:h.map(t=>(0,p.jsx)(l,{label:t,children:(0,p.jsx)(n,{...e,size:t})},t))})}},b={args:{text:`Premium`,color:`blue`},render:function(e,t){let{GradientChip:n,Button:r}=t.globals.profile===`coffee`?s:o,[i,a]=(0,f.useState)(!0),[c,u]=(0,f.useState)(!0);return(0,p.jsxs)(d,{children:[(0,p.jsx)(l,{label:`Default`,children:(0,p.jsx)(n,{...e})}),(0,p.jsx)(l,{label:`Selected · click to toggle`,children:(0,p.jsx)(n,{...e,selected:i,onClick:()=>a(!i)})}),(0,p.jsx)(l,{label:`Disabled`,children:(0,p.jsx)(n,{...e,disabled:!0})}),(0,p.jsx)(l,{label:`Closable`,children:c?(0,p.jsx)(n,{...e,closable:!0,onClose:()=>u(!1)}):(0,p.jsx)(r,{variant:`outline`,size:`sm`,onClick:()=>u(!0),children:`Restore`})})]})}},x=[`Default`,`Colors`,`Sizes`,`States`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: { text: 'Premium', color: 'blue' },
  render: function Demo(args, context) {
    const { GradientChip } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <GradientChip {...args} />
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: { text: 'Premium', color: 'blue' },
  render: function Demo(_, context) {
    const { GradientChip } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <div className="flex flex-wrap items-center gap-3">
        {colors.map((color) => (
          <GradientChip key={color} text={color} color={color} />
        ))}
      </div>
    )
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: { text: 'Premium', color: 'blue' },
  render: function Demo(args, context) {
    const { GradientChip } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        {sizes.map((size) => (
          <VariantSample key={size} label={size}>
            <GradientChip {...args} size={size} />
          </VariantSample>
        ))}
      </VariantGallery>
    )
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: { text: 'Premium', color: 'blue' },
  render: function Demo(args, context) {
    const { GradientChip, Button } = context.globals.profile === 'coffee' ? Coffee : Trading
    const [selected, setSelected] = useState(true)
    const [visible, setVisible] = useState(true)
    return (
      <VariantGallery>
        <VariantSample label="Default">
          <GradientChip {...args} />
        </VariantSample>
        <VariantSample label="Selected · click to toggle">
          <GradientChip {...args} selected={selected} onClick={() => setSelected(!selected)} />
        </VariantSample>
        <VariantSample label="Disabled">
          <GradientChip {...args} disabled />
        </VariantSample>
        <VariantSample label="Closable">
          {visible ? (
            <GradientChip {...args} closable onClose={() => setVisible(false)} />
          ) : (
            <Button variant="outline" size="sm" onClick={() => setVisible(true)}>
              Restore
            </Button>
          )}
        </VariantSample>
      </VariantGallery>
    )
  },
}`,...b.parameters?.docs?.source}}}}))();export{v as Colors,_ as Default,y as Sizes,b as States,x as __namedExportsOrder,g as default};