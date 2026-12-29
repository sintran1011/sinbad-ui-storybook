import{n as e,o as t}from"./chunk-zsgVPwQN.js";import{t as n}from"./react-CWGYqHWL.js";import{a as r,n as i,o as a,t as o,zt as s}from"./coffee-DTne4SGB.js";import{t as c}from"./jsx-runtime-CM0gwDA6.js";import{n as l,r as u,t as d}from"./VariantGallery-DUoSns7V.js";var f,p,m,h,g,_,v,y,b,x,S;e((()=>{r(),i(),f=t(n(),1),u(),p=c(),m=[`blue`,`purple`,`amber`,`green`,`rose`,`cyan`,`slate`,`indigo`,`red`,`orange`,`emerald`,`pink`,`gray`],h=[`sm`,`md`,`lg`],g={title:`Badge/NormalChip`,component:s,tags:[`autodocs`],argTypes:{color:{control:`select`,options:m},size:{control:`select`,options:h}}},_={args:{text:`Active`,color:`blue`},render:function(e,t){let{NormalChip:n}=t.globals.profile===`coffee`?o:a;return(0,p.jsx)(n,{...e})}},v={args:{text:`Active`,color:`blue`},render:function(e,t){let{NormalChip:n}=t.globals.profile===`coffee`?o:a;return(0,p.jsx)(`div`,{className:`flex flex-wrap items-center gap-3`,children:m.map(e=>(0,p.jsx)(n,{text:e,color:e},e))})}},y={args:{text:`Active`,color:`blue`},render:function(e,t){let{NormalChip:n}=t.globals.profile===`coffee`?o:a;return(0,p.jsx)(d,{children:h.map(t=>(0,p.jsx)(l,{label:t,children:(0,p.jsx)(n,{...e,size:t})},t))})}},b={args:{text:`Active`,color:`blue`},render:function(e,t){let{NormalChip:n,Button:r}=t.globals.profile===`coffee`?o:a,[i,s]=(0,f.useState)(!0),[c,u]=(0,f.useState)(!0);return(0,p.jsxs)(d,{children:[(0,p.jsx)(l,{label:`Default`,children:(0,p.jsx)(n,{...e})}),(0,p.jsx)(l,{label:`Selected · click to toggle`,children:(0,p.jsx)(n,{...e,selected:i,onClick:()=>s(!i)})}),(0,p.jsx)(l,{label:`Disabled`,children:(0,p.jsx)(n,{...e,disabled:!0})}),(0,p.jsx)(l,{label:`Closable`,children:c?(0,p.jsx)(n,{...e,closable:!0,onClose:()=>u(!1)}):(0,p.jsx)(r,{variant:`outline`,size:`sm`,onClick:()=>u(!0),children:`Restore`})})]})}},x={args:{text:`Active`,color:`blue`},render:function(e,t){let{NormalChip:n}=t.globals.profile===`coffee`?o:a;return(0,p.jsx)(d,{children:[`outline`,`default`,`secondary`,`destructive`,`ghost`,`link`].map(t=>(0,p.jsx)(l,{label:t,children:(0,p.jsx)(n,{...e,variant:t})},t))})}},S=[`Default`,`Colors`,`Sizes`,`States`,`Variants`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: { text: 'Active', color: 'blue' },
  render: function Demo(args, context) {
    const { NormalChip } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <NormalChip {...args} />
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: { text: 'Active', color: 'blue' },
  render: function Demo(_, context) {
    const { NormalChip } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <div className="flex flex-wrap items-center gap-3">
        {colors.map((color) => (
          <NormalChip key={color} text={color} color={color} />
        ))}
      </div>
    )
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: { text: 'Active', color: 'blue' },
  render: function Demo(args, context) {
    const { NormalChip } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        {sizes.map((size) => (
          <VariantSample key={size} label={size}>
            <NormalChip {...args} size={size} />
          </VariantSample>
        ))}
      </VariantGallery>
    )
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: { text: 'Active', color: 'blue' },
  render: function Demo(args, context) {
    const { NormalChip, Button } = context.globals.profile === 'coffee' ? Coffee : Trading
    const [selected, setSelected] = useState(true)
    const [visible, setVisible] = useState(true)
    return (
      <VariantGallery>
        <VariantSample label="Default">
          <NormalChip {...args} />
        </VariantSample>
        <VariantSample label="Selected · click to toggle">
          <NormalChip {...args} selected={selected} onClick={() => setSelected(!selected)} />
        </VariantSample>
        <VariantSample label="Disabled">
          <NormalChip {...args} disabled />
        </VariantSample>
        <VariantSample label="Closable">
          {visible ? (
            <NormalChip {...args} closable onClose={() => setVisible(false)} />
          ) : (
            <Button variant="outline" size="sm" onClick={() => setVisible(true)}>
              Restore
            </Button>
          )}
        </VariantSample>
      </VariantGallery>
    )
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: { text: 'Active', color: 'blue' },
  render: function Demo(args, context) {
    const { NormalChip } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        {(['outline', 'default', 'secondary', 'destructive', 'ghost', 'link'] as const).map(
          (variant) => (
            <VariantSample key={variant} label={variant}>
              <NormalChip {...args} variant={variant} />
            </VariantSample>
          ),
        )}
      </VariantGallery>
    )
  },
}`,...x.parameters?.docs?.source}}}}))();export{v as Colors,_ as Default,y as Sizes,b as States,x as Variants,S as __namedExportsOrder,g as default};