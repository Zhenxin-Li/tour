(function(root) {
  'use strict';
  async function query(host, params) {
    const url = new URL('https://' + host + '/w/api.php');
    url.search = new URLSearchParams({action:'query', format:'json', formatversion:2, origin:'*', ...params});
    const response = await fetch(url, {credentials:'omit', signal:AbortSignal.timeout(9000)});
    if (!response.ok) throw Error('资料暂不可用');
    return (await response.json()).query?.pages || [];
  }
  const plain = html => new DOMParser().parseFromString(html || '', 'text/html').body.textContent.trim();
  const key = s => (s || '').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
  function admission(value) {
    if (/^(?:free|free admission)$/i.test(value.trim())) return [0,0];
    const match = value.match(/^(?:(?:adult(?:s| admission)?|general admission)\s*:?\s*)?(?:US)?\$(\d+(?:\.\d{1,2})?)(?:\s*[-–]\s*\$?(\d+(?:\.\d{1,2})?))?(?=\s*(?:$|[,;.](?!\d)))/i);
    if (!match) return null;
    const low = Number(match[1]), high = Number(match[2] || match[1]);
    return high >= low && high <= 10000 ? [low, high] : null;
  }
  async function lookup(place) {
    const wiki = new URL(place.source);
    if (!['en.wikipedia.org','zh.wikipedia.org'].includes(wiki.hostname)) return {};
    const [details, guides] = await Promise.allSettled([
      query(wiki.hostname,{titles:place.name,redirects:1,prop:'extracts|pageimages|pageprops',exintro:1,explaintext:1,exchars:500,piprop:'name',pilicense:'free'}),
      query('en.wikivoyage.org',{generator:'search',gsrsearch:'"'+place.name.replaceAll('"','')+'"',gsrnamespace:0,gsrlimit:4,prop:'revisions',rvprop:'content',rvslots:'main'})
    ]);
    const page = details.value?.[0];
    const result = {intro:page?.extract || ''};
    for (const guide of guides.value || []) {
      const content = guide.revisions?.[0]?.slots?.main?.content || '';
      for (const listing of content.matchAll(/\{\{(?:see|do|listing)\s*\|([\s\S]*?)\}\}/gi)) {
        const fields = Object.fromEntries([...listing[1].matchAll(/(?:^|\|)\s*([a-z]+)\s*=\s*([^|]*)/gi)].map(m=>[m[1].toLowerCase(),m[2].trim()]));
        const matched = fields.wikidata && fields.wikidata === page?.pageprops?.wikibase_item ||
          [fields.wikipedia,fields.name].some(name=>key(name)===key(place.name));
        if (!matched) continue;
        if (fields.lat && fields.long && Math.hypot(Number(fields.lat)-place.lat,Number(fields.long)-place.lng) > .02) continue;
        const field = name => /^[^\[\]{}<>]*$/.test(fields[name]||'') ? (fields[name]||'') : '';
        result.guide = 'https://en.wikivoyage.org/wiki/'+encodeURIComponent(guide.title.replaceAll(' ','_'));
        result.opening = field('hours');
        result.fareText = field('price');
        result.transit = field('directions');
        const price = admission(result.fareText);
        if (price) [result.lo,result.hi] = price;
        const duration = field('content').match(/(?:allow|spend|plan for)\s+(?:about\s+)?(\d+(?:\.5)?)\s+hours?\b/i);
        if (duration && Number(duration[1])<=12 && Number(duration[1])>=.5) result.hours = Number(duration[1]);
        break;
      }
      if (result.guide) break;
    }
    if (page?.pageimage) try {
      const [file] = await query('commons.wikimedia.org',{titles:'File:'+page.pageimage,prop:'imageinfo',iiprop:'url|mime|extmetadata',iiurlwidth:800});
      const info = file?.imageinfo?.[0], meta = info?.extmetadata;
      const license = meta?.LicenseShortName?.value || '';
      if (/^image\/(jpeg|png|webp)$/.test(info?.mime||'') && /^(CC BY(?:-SA)? |CC0|Public domain)/i.test(license)) {
        const author = plain(meta.Artist?.value);
        if (author) result.photo = {image:info.thumburl||info.url, source:info.descriptionurl, author, license, licenseUrl:meta.LicenseUrl?.value||'', file:page.pageimage};
      }
    } catch (_) {}
    return result;
  }
  root.PlaceEnrichment = {lookup, admission};
})(window);
