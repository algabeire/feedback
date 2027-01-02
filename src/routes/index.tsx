import { createFileRoute } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { useMutation } from '@tanstack/react-query';
import { useEffect, useState, type FormEvent } from 'react';
import { ArrowDown, ArrowUpRight, Check, ChevronDown, Mail, MapPin, MessageSquare, Phone, Play, Send, X } from 'lucide-react';
import { sendFeedback } from '@/lib/feedback.functions';
import { originalArticle } from '@/lib/original-article';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Calaamadaha Sixirka Iyo Sixiroolaha' },
    { name: 'description', content: 'Halkan ka daawo casharo faahfaahinaya calaamadaha lagu garto sixirka iyo sixiroolaha. Videos, a personal account, and feedback.' },
    { property: 'og:title', content: 'Calaamadaha Sixirka Iyo Sixiroolaha' },
    { property: 'og:description', content: 'Video lessons, personal reflections, and a place to share your feedback.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});

const videos = [
  { id: 'OAPaNOwOBy4', title: 'Sign & Symptoms of Magic', subtitle: 'Jinn possession & the evil eye', label: 'LESSON 01' },
  { id: '970hdVVcrCk', title: 'How to Identify a Magician', subtitle: 'Understanding the signs', label: 'LESSON 02' },
  { id: 'ofcp4UOOXl4', title: 'Watch the third video', subtitle: 'Continue watching', label: 'LESSON 03' },
  { id: 'y8GtNHX0_ys', title: 'Sura Baqara Quran Reciter Ali Jabir', subtitle: 'Featured video', label: '' },
];

function VideoCard({ video, compact = false }: { video: typeof videos[number]; compact?: boolean }) {
  const [playing, setPlaying] = useState(false);
  return <article className={`video-card ${compact ? 'compact-video' : ''}`}>
    <div className="video-screen">
      {playing ? <iframe src={`https://www.youtube.com/embed/${video.id}?autoplay=1`} title={video.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /> :
        <button className="video-cover" onClick={() => setPlaying(true)} aria-label={`Play ${video.title}`}>
          {video.label && <span className="video-cover-label">{video.label}</span>}
          <span className="play-circle"><Play size={22} fill="currentColor" /></span>
          <span className="cover-caption">{video.title}</span>
          <span className="video-provider">YouTube <ArrowUpRight size={13} /></span>
        </button>}
    </div>
    <div className="video-caption"><div><h3>{video.title}</h3><p>{video.subtitle}</p></div>{video.label && <span className="lesson-number">{video.label.replace('LESSON ', '')}</span>}</div>
    {playing && <a className="youtube-link" href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noreferrer">Open on YouTube <ArrowUpRight size={13} /></a>}
  </article>;
}

function formatInlineText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('*') && part.endsWith('*')) return <em key={index}>{part.slice(1, -1)}</em>;
    return part;
  });
}

function ArticleBlock({ block }: { block: typeof originalArticle[number] }) {
  if (block.type === 'toc') return <li className="article-toc-item"><a href={block.href}>{formatInlineText(block.text)}</a></li>;
  if (block.type === 'heading') return <h3 id={block.id} className="original-subheading">{formatInlineText(block.text)}</h3>;
  if (block.type === 'subheading') return <h3 id={block.id} className="article-section-heading">{formatInlineText(block.text)}</h3>;
  if (block.type === 'list') return <li>{formatInlineText(block.text)}</li>;
  return <p>{formatInlineText(block.text)}</p>;
}

function ArticleContent({ blocks }: { blocks: typeof originalArticle }) {
  const elements = [];
  for (let i = 0; i < blocks.length; i++) {
    if (blocks[i].type === 'list' || blocks[i].type === 'toc') {
      const items = [];
      while (i < blocks.length && (blocks[i].type === 'list' || blocks[i].type === 'toc')) items.push(<ArticleBlock key={i} block={blocks[i++]} />);
      i--;
      elements.push(<ul key={`list-${i}`}>{items}</ul>);
    } else {
      elements.push(<ArticleBlock key={i} block={blocks[i]} />);
    }
  }
  return <>{elements}</>;
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const send = useServerFn(sendFeedback);
  const feedback = useMutation({ mutationFn: send });
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    feedback.mutate({ data: { name: String(form.get('name') ?? ''), email: String(form.get('email') ?? ''), message: String(form.get('message') ?? ''), trap: String(form.get('website') ?? '') } });
  };
  return <div className="site-page">
    <header className="site-nav">
      <a className="site-name" href="#top">Calaamadaha<span>Sixirka Iyo Sixiroolaha</span></a>
      <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
        <a href="#videos" onClick={() => setMenuOpen(false)}>Video lessons</a>
        <a href="#story" onClick={() => setMenuOpen(false)}>My story</a>
        <a href="#contact" className="nav-contact" onClick={() => setMenuOpen(false)}>Get in touch <ArrowUpRight size={16} /></a>
      </nav>
      <button className="menu-button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <ChevronDown />}</button>
    </header>
    <main>
      <section className="intro-section" id="top">
        <div className="intro-copy">
          <div className="eyebrow"><span className="small-rule" /> WATCH. READ. REFLECT.</div>
          <h1>Sign and <span>Symptoms</span><br />of Magic and<br />Magician.</h1>
          <p className="intro-description">Learn to recognize the signs and symptoms associated with magic and magicians.</p>
          <a className="primary-link" href="#videos"><Play size={15} fill="currentColor" /> Explore the videos <ArrowUpRight size={17} /></a>
          <a href="#story" className="intro-scroll"><span className="scroll-icon"><ArrowDown size={19} /></span><span>A personal story.<br /><strong>A space for reflection.</strong></span></a>
          <div className="intro-decoration" aria-hidden="true"><span /><span /><span /></div>
        </div>
        <div className="intro-videos" id="videos">
          <div className="section-topline"><span className="eyebrow">THE VIDEO COLLECTION</span><span className="collection-count">01 — 04</span></div>
          {videos.slice(0, 2).map(video => <VideoCard key={video.id} video={video} />)}
          <a href="#more-videos" className="all-videos-link">Continue watching <ArrowDown size={15} /></a>
        </div>
      </section>
      <section className="story-section" id="story">
        <div className="section-side"><div className="eyebrow">01 / PERSONAL REFLECTIONS</div><h2>Behind <br />the story.</h2><p>Experiences, observations,<br />and lessons along the way.</p><span className="side-line" /></div>
        <div className="story-content"><span className="article-tag">A PERSONAL ACCOUNT</span><h2>The Magic of the West</h2><div className="story-divider" />
          <div className="original-text"><ArticleContent blocks={expanded ? originalArticle : originalArticle.slice(0, 5)} /></div>
          <button className="text-button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? 'Show less' : 'Read the full story'}<ChevronDown size={16} className={expanded ? 'rotated' : ''} /></button>
        </div>
      </section>
      <section className="more-section" id="more-videos"><div className="section-side"><div className="eyebrow">02 / CONTINUE WATCHING</div><h2>One more <br />perspective.</h2><p>The third video from<br />the original collection.</p></div><div className="more-video-content">{videos.slice(2).map(video => <VideoCard key={video.id} video={video} compact />)}</div></section>
      <section className="contact-section" id="contact">
        <div className="contact-details"><div className="eyebrow">03 / LET’S CONNECT</div><h2>Your thoughts<br />are welcome.</h2><p>Have a question or feedback?<br />Leave a message using the form.</p>
          <div className="contact-items"><div className="contact-item"><Mail size={18} /><div><h3>Email</h3><span>information@untitled.ext</span></div></div><div className="contact-item"><Phone size={18} /><div><h3>Phone</h3><span>(000) 000-0000</span></div></div><div className="contact-item"><MapPin size={18} /><div><h3>Address</h3><span>1234 Somewhere Road<br />Nashville, TN 00000</span></div></div></div>
        </div>
        <div className="feedback-panel"><div className="form-heading"><MessageSquare size={19} /><h3>Share your feedback</h3></div>
          {feedback.data?.ok ? <div className="feedback-success" role="status"><span><Check size={28} /></span><h3>Thank you for your feedback.</h3><p>Your message has been saved.</p><button className="text-button" onClick={() => feedback.reset()}>Send another message <ArrowUpRight size={16} /></button></div> :
          <form onSubmit={submit}><div className="form-row"><div><label htmlFor="name">Your name</label><input id="name" name="name" placeholder="Name" required maxLength={120} autoComplete="name" /></div><div><label htmlFor="email">Email address</label><input id="email" name="email" placeholder="Email" required type="email" maxLength={254} autoComplete="email" /></div></div><label htmlFor="message">Your message</label><textarea id="message" name="message" placeholder="What would you like to share?" required rows={6} maxLength={10000} /><div className="form-trap" aria-hidden="true"><label htmlFor="website">Website</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
          {(feedback.isError || feedback.data?.ok === false) && <p className="form-error" role="alert">Your message could not be saved. Please try again.</p>}
          <div className="form-bottom"><span>Your feedback is sent privately.</span><button className="primary-link" type="submit" disabled={!ready || feedback.isPending}>{feedback.isPending ? 'Sending…' : 'Send message'}<Send size={15} /></button></div></form>}
        </div>
      </section>
    </main>
    <footer className="site-footer"><span>© Calaamadaha Sixirka Iyo Sixiroolaha</span><span>Original design inspiration: <a href="https://html5up.net" target="_blank" rel="noreferrer">HTML5 UP</a></span><a href="#top">Back to top <ArrowUpRight size={14} /></a></footer>
  </div>;
}
