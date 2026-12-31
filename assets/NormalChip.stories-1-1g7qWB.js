import{n as e,o as t,r as n}from"./chunk-zsgVPwQN.js";import{t as r}from"./react-CWGYqHWL.js";import{a as i,n as a,o,t as s,zt as c}from"./coffee-OzGVkF_d.js";import{t as l}from"./jsx-runtime-CM0gwDA6.js";import{n as u,r as d,t as f}from"./VariantGallery-BMFqaVCw.js";var p=n({Colors:()=>b,Default:()=>y,Sizes:()=>x,States:()=>S,Variants:()=>C,__namedExportsOrder:()=>w,default:()=>v}),m,h,g,_,v,y,b,x,S,C,w,T=e((()=>{i(),a(),m=t(r(),1),d(),h=l(),g=[`blue`,`purple`,`amber`,`green`,`rose`,`cyan`,`slate`,`indigo`,`red`,`orange`,`emerald`,`pink`,`gray`],_=[`sm`,`md`,`lg`],v={title:`Badge/NormalChip`,component:c,tags:[`autodocs`],argTypes:{color:{control:`select`,options:g},size:{control:`select`,options:_}}},y={args:{text:`Active`,color:`blue`},render:function(e,t){let{NormalChip:n}=t.globals.profile===`coffee`?s:o;return(0,h.jsx)(n,{...e})}},b={args:{text:`Active`,color:`blue`},render:function(e,t){let{NormalChip:n}=t.globals.profile===`coffee`?s:o;return(0,h.jsx)(`div`,{className:`flex flex-wrap items-center gap-3`,children:g.map(e=>(0,h.jsx)(n,{text:e,color:e},e))})}},x={args:{text:`Active`,color:`blue`},render:function(e,t){let{NormalChip:n}=t.globals.profile===`coffee`?s:o;return(0,h.jsx)(f,{children:_.map(t=>(0,h.jsx)(u,{label:t,children:(0,h.jsx)(n,{...e,size:t})},t))})}},S={args:{text:`Active`,color:`blue`},render:function(e,t){let{NormalChip:n,Button:r}=t.globals.profile===`coffee`?s:o,[i,a]=(0,m.useState)(!0),[c,l]=(0,m.useState)(!0);return(0,h.jsxs)(f,{children:[(0,h.jsx)(u,{label:`Default`,children:(0,h.jsx)(n,{...e})}),(0,h.jsx)(u,{label:`Selected · click to toggle`,children:(0,h.jsx)(n,{...e,selected:i,onClick:()=>a(!i)})}),(0,h.jsx)(u,{label:`Disabled`,children:(0,h.jsx)(n,{...e,disabled:!0})}),(0,h.jsx)(u,{label:`Closable`,children:c?(0,h.jsx)(n,{...e,closable:!0,onClose:()=>l(!1)}):(0,h.jsx)(r,{variant:`outline`,size:`sm`,onClick:()=>l(!0),children:`Restore`})})]})}},C={args:{text:`Active`,color:`blue`},render:function(e,t){let{NormalChip:n}=t.globals.profile===`coffee`?s:o;return(0,h.jsx)(f,{children:[`outline`,`default`,`secondary`,`destructive`,`ghost`,`link`].map(t=>(0,h.jsx)(u,{label:t,children:(0,h.jsx)(n,{...e,variant:t})},t))})}},w=[`Default`,`Colors`,`Sizes`,`States`,`Variants`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: { text: 'Active', color: 'blue' },
  render: function Demo(args, context) {
    const { NormalChip } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <NormalChip {...args} />
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}}}));T();export{b as Colors,y as Default,x as Sizes,S as States,C as Variants,w as __namedExportsOrder,v as default,T as n,p as t};