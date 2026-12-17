const colors = ['primary','secondary','neutral','success','error','warning','muted','line','sky','paper','background','hover','active']

export default { title: 'UI-kit/Tokens' }

export const Palette = { render: () => <div style={{ display:'grid', gap:12 }}>
  {colors.map(name => <div key={name} style={{ display:'flex', alignItems:'center', gap:16 }}>
    <div style={{ width:100, height:36, borderRadius:8, background:'var(--' + name + ')' }}/>
    {name} {getComputedStyle(document.documentElement).getPropertyValue('--' + name)}
  </div>)}
</div> }

export const Typography = { render: () => <div style={{display:'grid',gap:16}}>
  <h1>H1 · Що хочеш встигнути?</h1>
  <h2>H2 · Розклад дзвінків</h2>
  <h3>H3 · Підготувати два слайди</h3>
  <p>Body · До початку пари залишилося 30 хвилин.</p>
  <small>Caption · Вийти об 11:55</small>
</div> }
