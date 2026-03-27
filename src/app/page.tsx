import fs from 'fs';
import path from 'path';
import * as cheerio from 'cheerio';
import connectMongo from '@/libs/mongodb';
import Project from '@/models/Project';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const filePath = path.join(process.cwd(), 'public', 'index.html');
  let html = '';
  
  try {
    html = fs.readFileSync(filePath, 'utf-8');
  } catch(e) {
    return <div><h1 style={{color:'red'}}>Failed to load public/index.html</h1><p>Ensure the html portfolio file exists.</p></div>;
  }
  
  const $ = cheerio.load(html);
  
  try {
    await connectMongo();
    const projects = await Project.find().sort({ order: 1, createdAt: -1 }).lean();
    
    // Replace Projects
    const portfolioWrap = $('.as-portfolio-1-wrap');
    if (portfolioWrap.length && projects.length > 0) {
      let leftHtml = '';
      let rightHtml = '';
      projects.forEach((p: any, index: number) => {
         const tagsHtml = p.tags && p.tags.map((t: string) => `<a href="${p.link || '#'}" class="link-elm as-p-1">${t}</a>`).join('');
         const projectHtml = `
            <div class="as-portfolio-1-item has-v2 wa_magnetic_1_trigger">
                <div class="item-img wa-fix wa-img-cover wa-p-relative">
                    <img src="${p.imageUrl}" alt="${p.title}" class="wa_magnetic_1_elm">
                    <div class="item-tags">
                        ${tagsHtml || ''}
                    </div>
                </div>
                <div class="content-wrap">
                    <h4 class="as-h-1 title wa_magnetic_btn_1">
                        <a href="${p.link || '#'}">${p.title}</a>
                    </h4>
                    <p class="as-p-1 disc">${p.description}</p>
                </div>
            </div>
         `;
         if (index % 2 === 0) leftHtml += projectHtml;
         else rightHtml += projectHtml;
      });
      portfolioWrap.empty();
      portfolioWrap.append(`<div class="left">${leftHtml}</div><div class="right">${rightHtml}</div>`);
    }
  } catch (err) {
    console.error("Database connection or parsing failed:", err);
  }

  const headHtml = $('head').html() || '';
  const bodyHtml = $('body').html() || '';
  const bodyClass = $('body').attr('class') || '';

  return (
    <>
      {/* Inject original CSS, Fonts, and JS references directly from the template */}
      <div dangerouslySetInnerHTML={{ __html: headHtml }} />
      {/* Set the precise classNames required for the exact design to body */}
      <script dangerouslySetInnerHTML={{ __html: `document.body.className = "${bodyClass}";` }} />
      {/* Render the original structure with modifications */}
      <div id="original-body-content" dangerouslySetInnerHTML={{ __html: bodyHtml }} />
    </>
  );
}
