import{n as e,o as t,r as n}from"./chunk-zsgVPwQN.js";import{t as r}from"./react-CWGYqHWL.js";import{Rt as i,a,n as o,o as s,t as c}from"./coffee-BMbkrrZY.js";import{t as l}from"./jsx-runtime-CM0gwDA6.js";import{n as u,r as d,t as f}from"./VariantGallery-BMFqaVCw.js";var p=n({Colors:()=>b,Default:()=>y,Sizes:()=>x,States:()=>S,__namedExportsOrder:()=>C,default:()=>v}),m,h,g,_,v,y,b,x,S,C,w=e((()=>{a(),o(),m=t(r(),1),d(),h=l(),g=[`stable`,`urgent`,`green`,`red`,`orange`,`blue`,`teal`,`amber`,`yellow`,`indigo`,`violet`,`purple`,`pink`,`cyan`,`sky`,`gray`],_=[`sm`,`md`,`lg`],v={title:`Badge/StatusChip`,component:i,tags:[`autodocs`],argTypes:{color:{control:`select`,options:g},size:{control:`select`,options:_}}},y={args:{text:`Available`,color:`green`},render:function(e,t){let{StatusChip:n}=t.globals.profile===`coffee`?c:s;return(0,h.jsx)(n,{...e})}},b={args:{text:`Available`,color:`green`},render:function(e,t){let{StatusChip:n}=t.globals.profile===`coffee`?c:s;return(0,h.jsx)(`div`,{className:`flex flex-wrap items-center gap-3`,children:g.map(e=>(0,h.jsx)(n,{text:e,color:e},e))})}},x={args:{text:`Available`,color:`green`},render:function(e,t){let{StatusChip:n}=t.globals.profile===`coffee`?c:s;return(0,h.jsx)(f,{children:_.map(t=>(0,h.jsx)(u,{label:t,children:(0,h.jsx)(n,{...e,size:t})},t))})}},S={args:{text:`Available`,color:`green`},render:function(e,t){let{StatusChip:n,Button:r}=t.globals.profile===`coffee`?c:s,[i,a]=(0,m.useState)(!0),[o,l]=(0,m.useState)(!0);return(0,h.jsxs)(f,{children:[(0,h.jsx)(u,{label:`Default`,children:(0,h.jsx)(n,{...e})}),(0,h.jsx)(u,{label:`Selected · click to toggle`,children:(0,h.jsx)(n,{...e,selected:i,onClick:()=>a(!i)})}),(0,h.jsx)(u,{label:`Disabled`,children:(0,h.jsx)(n,{...e,disabled:!0})}),(0,h.jsx)(u,{label:`Closable`,children:o?(0,h.jsx)(n,{...e,closable:!0,onClose:()=>l(!1)}):(0,h.jsx)(r,{variant:`outline`,size:`sm`,onClick:()=>l(!0),children:`Restore`})})]})}},C=[`Default`,`Colors`,`Sizes`,`States`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: { text: 'Available', color: 'green' },
  render: function Demo(args, context) {
    const { StatusChip } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <StatusChip {...args} />
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: { text: 'Available', color: 'green' },
  render: function Demo(_, context) {
    const { StatusChip } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <div className="flex flex-wrap items-center gap-3">
        {colors.map((color) => (
          <StatusChip key={color} text={color} color={color} />
        ))}
      </div>
    )
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: { text: 'Available', color: 'green' },
  render: function Demo(args, context) {
    const { StatusChip } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <VariantGallery>
        {sizes.map((size) => (
          <VariantSample key={size} label={size}>
            <StatusChip {...args} size={size} />
          </VariantSample>
        ))}
      </VariantGallery>
    )
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: { text: 'Available', color: 'green' },
  render: function Demo(args, context) {
    const { StatusChip, Button } = context.globals.profile === 'coffee' ? Coffee : Trading
    const [selected, setSelected] = useState(true)
    const [visible, setVisible] = useState(true)
    return (
      <VariantGallery>
        <VariantSample label="Default">
          <StatusChip {...args} />
        </VariantSample>
        <VariantSample label="Selected · click to toggle">
          <StatusChip {...args} selected={selected} onClick={() => setSelected(!selected)} />
        </VariantSample>
        <VariantSample label="Disabled">
          <StatusChip {...args} disabled />
        </VariantSample>
        <VariantSample label="Closable">
          {visible ? (
            <StatusChip {...args} closable onClose={() => setVisible(false)} />
          ) : (
            <Button variant="outline" size="sm" onClick={() => setVisible(true)}>
              Restore
            </Button>
          )}
        </VariantSample>
      </VariantGallery>
    )
  },
}`,...S.parameters?.docs?.source}}}}));w();export{b as Colors,y as Default,x as Sizes,S as States,C as __namedExportsOrder,v as default,w as n,p as t};