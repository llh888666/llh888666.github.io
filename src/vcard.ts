import { SITE_CONTENT } from './content';

export function downloadVCard(): void {
  const { profile } = SITE_CONTENT;
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${profile.name}`,
    `N:李;立宏;;;`,
    `TITLE:${profile.roleTagline}`,
    'ORG:卓望信息技术（北京）有限公司',
    `TEL;TYPE=CELL,VOICE:+86${profile.phone}`,
    `EMAIL;TYPE=INTERNET,WORK:${profile.email}`,
    `X-WECHAT:${profile.wechat}`,
    `URL:${profile.homepage}`,
    `URL;TYPE=PORTFOLIO:${profile.portfolioUrl}`,
    `X-SOCIALPROFILE;TYPE=github:${profile.githubUrl}`,
    `NOTE:微信：${profile.wechat} | 电话：${profile.phone} | 专注智能运维智能体、AI 研发效能与算力治理。全部项目演示：${profile.portfolioUrl}`,
    'END:VCARD',
  ];

  const vcfBody = lines.join('\r\n') + '\r\n';
  const blob = new Blob([vcfBody], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${profile.englishName.replace(/\s+/g, '-')}-Card.vcf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
