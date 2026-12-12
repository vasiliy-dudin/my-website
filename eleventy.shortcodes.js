import { imageShortcode } from "./eleventy.images.js";
import { md } from "./eleventy.markdown.js";

// Rendered width of a carousel switcher thumbnail
const CAROUSEL_THUMB_WIDTH = 180;

// myRole team line
const DEFAULT_TEAM_LABEL = 'Team';
const AVATAR_SRC = '/pages/index/images/photo.png';
// Rendered avatar size; the image helper adds the 2x variants
const AVATAR_WIDTH = 32;

/**
 * Escapes a front-matter string for use in an HTML attribute or text node.
 * Returns the escaped string.
 */
function escapeHtml(value) {
	return String(value)
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#39;');
}

/**
 * Number of people a myRole team entry stands for.
 * Returns 1 for the designer's own entry, otherwise its count (default 1).
 */
function memberCount(member) {
	return member.isMe ? 1 : (member.count || 1);
}

/**
 * Renders one myRole team entry as a list item.
 * Returns the HTML string.
 */
function renderTeamMember(member, avatarHTML) {
	const role = escapeHtml(member.role || '');

	// The space before the role is dropped visually by the tile layout but keeps
	// "1 Product manager" readable for screen readers and copied text
	if (member.isMe) {
		return `<li class="my-role__member --me"><span class="my-role__avatar">${avatarHTML}</span> <span class="my-role__role">${role}</span></li>`;
	}
	return `<li class="my-role__member"><span class="my-role__count">${memberCount(member)}</span> <span class="my-role__role">${role}</span></li>`;
}

/** Registers the site's shortcodes. @param {import("@11ty/eleventy/UserConfig").default} config */
export default config => {
	// MD in NJK
	config.addPairedShortcode("md", (content) => {
		return md.render(content.replace(/^\s+/gm, ''));
	});


	// Wrapper for project sections
	config.addPairedShortcode("projectSection", function(content) {
		// Convert tabs to spaces while preserving relative indentation
		const cleanedContent = content.replace(/^(\t+)/gm, (match, tabs) => '  '.repeat(tabs.length));
		const renderedContent = md.render(cleanedContent);

		return `<div class="project-section">
			<div class="container --project">${renderedContent}</div>
		</div>`;
	});

	// Emphasize text block
	config.addPairedShortcode("callout", function(content) {
		// Convert tabs to spaces while preserving relative indentation
		const cleanedContent = content.replace(/^(\t+)/gm, (match, tabs) => '  '.repeat(tabs.length));
		const renderedContent = md.render(cleanedContent);

		return `<div class="callout">${renderedContent}</div>`;
	});

	// Impact in a case study
	config.addShortcode("impact", function(args) {
		const impactHTML = [
			`<div class="impact --${args.goodOrBad}${args.mainOrNot ? ` --${args.mainOrNot}` : ''}">`,
				`<div class="impact__header">`,
					`<div class="impact__values">
						${args.valueOld ? `<span class="impact__oneValue">${args.valueOld}</span> → ` : ''}<span class="impact__oneValue">${args.valueNew}</span>
					</div>`,
					args.mainOrNot === 'main' ? `<div class="impact__mainLabel">Main</div>` : '',
				`</div>`,
				args.name ? `<div class="impact__name">${args.name}</div>` : '',
				args.goal ? `<div class="impact__goal">Goal: ${args.goal}</div>` : '',
			`</div>`
		].filter(Boolean).join('');

		return impactHTML;
	});
	config.addPairedShortcode("ImpactRow", function(content) {
		return `<div class="impactRow">${content}</div>`;
	});

	// emphasize inline values
	config.addShortcode("highlightValue", function(val, classname) {
		return `<span class="highlightValue --${classname}">${val}</span>`;
	});

	config.addPairedShortcode("highlight", function(content) {
		return `<b class="project-section__highlights">${content}</b>`;
	});

	// currentYear
	config.addShortcode("currentYear", () => `${new Date().getFullYear()}`);

	// Projects
	config.addPairedShortcode("projectColumn", function(content) {
		return `
			<div class="project-body__column">
				${content}
			</div>
			`;
	});


	// Team line for the "My role" section: label with headcount, then one
	// entry per role; the designer's entry shows the avatar instead of a count
	config.addShortcode("myRole", async function(args) {
		if (!args.team) {
			throw new Error("Missing `team` on myRole shortcode");
		}

		const members = Array.isArray(args.team) ? args.team : [args.team];
		const label = escapeHtml(args.label || DEFAULT_TEAM_LABEL);
		const headcount = members.reduce((sum, member) => sum + memberCount(member), 0);
		const avatarHTML = await imageShortcode.call(this, {
			src: AVATAR_SRC,
			className: '',
			alt: '',
			width: AVATAR_WIDTH,
			priority: 'low'
		});
		const membersHTML = members.map(member => renderTeamMember(member, avatarHTML)).join('');

		// One line on purpose: a blank line inside would end the HTML block
		// when the surrounding projectSection is rendered as markdown
		return `<div class="my-role"><p class="my-role__label">${label} of ${headcount}</p><ul class="my-role__team">${membersHTML}</ul></div>`;
	});


	// Image carousel with chip switchers and a per-slide caption
	config.addShortcode("carousel", async function(args) {
		if (!args.id) {
			throw new Error("Missing `id` on carousel shortcode");
		}
		if (!args.slides) {
			throw new Error(`Missing \`slides\` on carousel shortcode: ${args.id}`);
		}
		if (!args.width) {
			throw new Error(`Missing \`width\` on carousel shortcode: ${args.id}`);
		}

		const carouselId = args.id;
		const lightboxGroup = `carousel-${carouselId}`;
		const slides = Array.isArray(args.slides) ? args.slides : [args.slides];

		if (!slides.length) {
			throw new Error(`Empty \`slides\` on carousel shortcode: ${args.id}`);
		}

		const slidesHTML = await Promise.all(slides.map(async (slide, index) => {
			const panelId = `carousel-${carouselId}-panel-${index}`;
			const chipId = `carousel-${carouselId}-chip-${index}`;
			const caption = escapeHtml(slide.caption || '');

			const imgHTML = await imageShortcode.call(this, {
				src: slide.src,
				className: '',
				alt: slide.alt,
				width: args.width,
				priority: args.priority || 'low',
				lightbox: true,
				lightboxWidth: args.lightboxWidth,
				lightboxCaption: caption,
				lightboxGroup
			});

			return `<div class="f-carousel__slide" role="tabpanel" id="${panelId}" aria-labelledby="${chipId}" data-caption="${caption}">${imgHTML}</div>`;
		}));

		const chipsHTML = await Promise.all(slides.map(async (slide, index) => {
			const panelId = `carousel-${carouselId}-panel-${index}`;
			const chipId = `carousel-${carouselId}-chip-${index}`;
			const label = escapeHtml(slide.label || `Slide ${index + 1}`);
			const isSelected = index === 0;

			// The thumbnail is decorative: `label` names the button instead
			const thumbHTML = await imageShortcode.call(this, {
				src: slide.src,
				className: 'carousel__thumb',
				alt: '',
				width: CAROUSEL_THUMB_WIDTH,
				priority: 'low'
			});

			return `<button type="button" class="carousel__chip" role="tab" id="${chipId}" aria-controls="${panelId}" aria-selected="${isSelected}" aria-label="${label}" tabindex="${isSelected ? 0 : -1}">${thumbHTML}</button>`;
		}));

		const firstCaption = escapeHtml(slides[0].caption || '');
		const chipsLabel = escapeHtml(args.chipsLabel || 'Choose slide');

		// A fixed height is emitted as a ratio so the frame keeps its
		// proportions as the page narrows instead of leaving a tall gap
		const frameStyle = args.height
			? ` style="--carousel-ratio: ${args.width} / ${args.height}"`
			: '';
		const fixedHeightAttr = args.height ? ' data-fixed-height' : '';

		return `<figure class="carousel" id="carousel-${carouselId}"${fixedHeightAttr}${frameStyle}>
			<div class="f-carousel" data-carousel>
				<div class="f-carousel__viewport">
					${slidesHTML.join('')}
				</div>
			</div>
			<div class="carousel__chips" role="tablist" aria-label="${chipsLabel}">
				${chipsHTML.join('')}
			</div>
			<figcaption class="carousel__caption" aria-live="polite">${firstCaption}</figcaption>
		</figure>`;
	});
}
