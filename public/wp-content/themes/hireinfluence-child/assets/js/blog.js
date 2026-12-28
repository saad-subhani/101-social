/**
 * 101 Social blog enhancements (no dependencies, loaded with defer on blog screens only).
 *
 * - Reading progress bar (articles)
 * - "On this page" rail built from the article's existing table-of-contents links or heading IDs
 *   (never creates or changes heading IDs), with active-section highlighting
 * - Accessible toggle for the in-article table of contents from the parent theme
 * - Horizontal scroll wrapper for wide tables
 * - Copy-link share button
 *
 * Everything degrades gracefully: without JavaScript the article, in-article table of contents
 * and share links all still work.
 */
( function () {
	'use strict';

	var doc = document;
	var single = doc.querySelector( '.hib-single' );
	var prose = doc.querySelector( '.hib-prose' );
	var reduceMotion = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;

	/* Wide tables: wrap so they scroll sideways instead of breaking the layout. */
	if ( prose ) {
		// Standard WordPress tables only; custom-designed tables (with their own class) keep their own layout.
		Array.prototype.forEach.call( prose.querySelectorAll( '.wp-block-table table, table:not([class])' ), function ( table ) {
			if ( table.closest( '#hi-imm' ) ) {
				return;
			}
			var parent = table.parentElement;
			if ( ! parent || parent.classList.contains( 'hib-table-wrap' ) ) {
				return;
			}
			if ( parent.tagName === 'FIGURE' && parent.classList.contains( 'wp-block-table' ) ) {
				parent.classList.add( 'hib-table-wrap' );
				return;
			}
			var wrap = doc.createElement( 'div' );
			wrap.className = 'hib-table-wrap';
			wrap.setAttribute( 'tabindex', '0' );
			wrap.setAttribute( 'role', 'region' );
			wrap.setAttribute( 'aria-label', 'Table' );
			parent.insertBefore( wrap, table );
			wrap.appendChild( table );
		} );
	}

	/* Parent theme's in-article TOC (div#toc > h5.toc-label + ul.toc-list): make it a real toggle. */
	var themeToc = prose ? prose.querySelector( '.toc-content' ) : null;
	if ( themeToc ) {
		var label = themeToc.querySelector( '.toc-label' );
		var list = themeToc.querySelector( '.toc-list' );
		if ( label && list ) {
			if ( ! list.id ) {
				list.id = 'hib-toc-inline-list';
			}
			label.setAttribute( 'role', 'button' );
			label.setAttribute( 'tabindex', '0' );
			label.setAttribute( 'aria-controls', list.id );
			label.setAttribute( 'aria-expanded', 'false' );
			var toggle = function () {
				var open = label.getAttribute( 'aria-expanded' ) === 'true';
				label.setAttribute( 'aria-expanded', open ? 'false' : 'true' );
				label.classList.toggle( 'active', ! open );
				list.classList.toggle( 'active', ! open );
				list.style.height = open ? '0px' : list.scrollHeight + 12 + 'px';
			};
			label.addEventListener( 'click', toggle );
			label.addEventListener( 'keydown', function ( e ) {
				if ( e.key === 'Enter' || e.key === ' ' ) {
					e.preventDefault();
					toggle();
				}
			} );
		}
	}

	/* "On this page" rail. */
	var rail = doc.querySelector( '[data-hib-toc]' );
	if ( rail && prose ) {
		var items = [];
		var seen = {};
		var addItem = function ( id, text, level ) {
			id = decodeURIComponent( id || '' );
			text = ( text || '' ).replace( /\s+/g, ' ' ).trim();
			if ( ! id || ! text || seen[ id ] ) {
				return;
			}
			var target = doc.getElementById( id );
			if ( ! target || ! prose.contains( target ) ) {
				return;
			}
			seen[ id ] = true;
			items.push( { id: id, text: text, level: level, target: target } );
		};

		// 1) Links from an existing table of contents (theme TOC or Easy TOC).
		var tocLinks = prose.querySelectorAll( '.toc-list a[href^="#"], #ez-toc-container a[href^="#"]' );
		Array.prototype.forEach.call( tocLinks, function ( a ) {
			// FAQ questions are hidden from the in-article TOC by the "HI - Blog table of contents
			// styling" snippet (li.hi-toc-faq); keep the rail consistent with it.
			if ( a.closest( 'li.hi-toc-faq' ) ) {
				return;
			}
			var id = a.getAttribute( 'href' ).slice( 1 );
			var target = doc.getElementById( decodeURIComponent( id ) );
			var heading = target && ( /^H[2-6]$/.test( target.tagName ) ? target : target.closest( 'h2,h3,h4,h5,h6' ) );
			var level = heading ? parseInt( heading.tagName.slice( 1 ), 10 ) : 2;
			addItem( id, a.textContent, level );
		} );

		// 2) Otherwise, H2/H3 headings that already carry an ID.
		if ( ! items.length ) {
			Array.prototype.forEach.call( prose.querySelectorAll( 'h2[id], h3[id]' ), function ( h ) {
				if ( h.closest( '.hi-bcta, .hi-bcta-top, .toc-content, #ez-toc-container' ) ) {
					return;
				}
				addItem( h.id, h.textContent, parseInt( h.tagName.slice( 1 ), 10 ) );
			} );
		}

		// Keep the rail scannable: H2s and H3s for shorter articles, H2s only for long outlines.
		items = items.filter( function ( it ) {
			return it.level <= 3;
		} );
		if ( items.length > 16 ) {
			var h2Only = items.filter( function ( it ) {
				return it.level === 2;
			} );
			if ( h2Only.length >= 2 ) {
				items = h2Only;
			}
		}
		items = items.slice( 0, 40 );

		if ( items.length >= 2 ) {
			var ol = rail.querySelector( '.hib-toc__list' );
			var links = [];
			items.forEach( function ( it ) {
				var li = doc.createElement( 'li' );
				if ( it.level > 2 ) {
					li.className = 'hib-toc__sub';
				}
				var a = doc.createElement( 'a' );
				a.href = '#' + encodeURIComponent( it.id );
				a.textContent = it.text;
				a.addEventListener( 'click', function ( e ) {
					e.preventDefault();
					it.target.scrollIntoView( { behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' } );
					if ( history.replaceState ) {
						history.replaceState( null, '', '#' + encodeURIComponent( it.id ) );
					}
				} );
				li.appendChild( a );
				ol.appendChild( li );
				links.push( a );
			} );
			rail.hidden = false;
			doc.body.classList.add( 'hib-has-rail-toc' );

			if ( 'IntersectionObserver' in window ) {
				var current = null;
				var setActive = function ( index ) {
					if ( current === index ) {
						return;
					}
					current = index;
					links.forEach( function ( l, i ) {
						l.classList.toggle( 'is-active', i === index );
						if ( i === index ) {
							l.setAttribute( 'aria-current', 'true' );
						} else {
							l.removeAttribute( 'aria-current' );
						}
					} );
				};
				var visible = {};
				var io = new IntersectionObserver( function ( entries ) {
					entries.forEach( function ( en ) {
						visible[ en.target.id ] = en.isIntersecting;
					} );
					// Active = last heading above the upper third of the viewport.
					var idx = 0;
					for ( var i = 0; i < items.length; i++ ) {
						if ( items[ i ].target.getBoundingClientRect().top < window.innerHeight * 0.33 ) {
							idx = i;
						}
					}
					setActive( idx );
				}, { rootMargin: '0px 0px -60% 0px', threshold: [ 0, 1 ] } );
				items.forEach( function ( it ) {
					io.observe( it.target );
				} );
				setActive( 0 );
			}
		}
	}

	/* Reading progress. */
	var bar = doc.querySelector( '.hib-progress' );
	if ( bar && single && prose ) {
		var ticking = false;
		var update = function () {
			ticking = false;
			var rect = prose.getBoundingClientRect();
			var total = rect.height - window.innerHeight * 0.6;
			var done = Math.min( 1, Math.max( 0, ( -rect.top + window.innerHeight * 0.2 ) / ( total > 0 ? total : 1 ) ) );
			bar.style.setProperty( '--hib-p', done.toFixed( 4 ) );
		};
		window.addEventListener( 'scroll', function () {
			if ( ! ticking ) {
				ticking = true;
				window.requestAnimationFrame( update );
			}
		}, { passive: true } );
		window.addEventListener( 'resize', update );
		update();
	}

	/* Copy link. */
	Array.prototype.forEach.call( doc.querySelectorAll( '[data-hib-copy]' ), function ( btn ) {
		btn.addEventListener( 'click', function () {
			var url = btn.getAttribute( 'data-hib-copy' );
			var label = btn.querySelector( '[data-hib-copy-label]' );
			var done = function () {
				btn.classList.add( 'is-copied' );
				if ( label ) {
					label.textContent = 'Link copied';
				}
				setTimeout( function () {
					btn.classList.remove( 'is-copied' );
					if ( label ) {
						label.textContent = 'Copy link';
					}
				}, 2000 );
			};
			if ( navigator.clipboard && navigator.clipboard.writeText ) {
				navigator.clipboard.writeText( url ).then( done, function () {} );
			} else {
				var ta = doc.createElement( 'textarea' );
				ta.value = url;
				ta.setAttribute( 'readonly', '' );
				ta.style.position = 'absolute';
				ta.style.left = '-9999px';
				doc.body.appendChild( ta );
				ta.select();
				try {
					doc.execCommand( 'copy' );
					done();
				} catch ( e ) {}
				doc.body.removeChild( ta );
			}
		} );
	} );
}() );
