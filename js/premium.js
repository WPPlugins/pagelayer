

// Render for audio
function pagelayer_render_pl_audio(el){
	
	el.tmp['src-url'] = el.tmp['src-url'] || el.atts['src'];
	
	return;
	
	/*// Do we have a URL ?
	if(!pagelayer_empty(el.atts['a_url'])){
				
		//Get the file extension
		var extension = el.atts['a_url'].substr(el.atts['a_url'].lastIndexOf('.') + 1);
	
		//Create source tag according to audio file
		switch(extension){
			
			default:
			case 'mp3':
				el.atts['a_type'] = 'audio/mpeg';
				break;
			
			case 'ogg':
				el.atts['a_type']= 'audio/ogg';
				break;
			
			case 'wav':
				el.atts['a_type'] = 'audio/wav';
				break;
			
		}
		
	}
	
	// Add the attr
	if(!pagelayer_empty(el.atts['a_url']) && !pagelayer_empty(el.atts['a_type'])){
		el.CSS.attr.push({'sel': '{{element}} source', 'val': 'src="{{a_url}}"'});
		el.CSS.attr.push({'sel': '{{element}} source', 'val': 'type="{{a_type}}"'});
	} */
	
};

// render the video slider
function pagelayer_render_html_pl_video_slider(el){

	var pager = (!pagelayer_empty(el.atts['slider_pager'])) ? true : false;
	var loop = (!pagelayer_empty(el.atts['slider_loop'])) ? true : false;
	var autoplay = (!pagelayer_empty(el.atts['autoplay']))? true : false;
	var slideshow_speed = parseInt(el.atts['slideshow_speed']);
	var slideshow_start = parseInt(el.atts['slideshow_start']);
	var slider_preload = el.atts['slider_preload'];

	jQuery("[pagelayer-id="+el.id+"] .pagelayer-video-slider-holder").slippry({
		elements: "div.pagelayer-video",
		auto: autoplay,
		speed: slideshow_speed,
		transition:''+el.atts['slider_transition']+'',
		preload: ''+slider_preload+'',
		pager: pager,
		start : slideshow_start,
		loop : loop,
	});
};

// Render the share
function pagelayer_render_pl_share(el){
	
	if('text' in el.atts){
		el.atts['icon_label'] = el.atts['text'];
	}else{
		var labelList = { 'Facebook' : ['facebook', 'facebook-official', 'facebook-square'],
			'Twitter' : ['twitter', 'twitter-square'],
			'Google+' : ['google-plus', 'google-plus-square'],
			'Instagram' : ['instagram'],
			'Linkedin' : ['linkedin', 'linkedin-square'],
			'pinterest' : ['pinterest', 'pinterest-p', 'pinterest-square'],
			'Reddit' : ['reddit-alien', 'reddit-square', 'reddit'],
			'Skype' : ['skype'],
			'Stumbleupon' : ['stumbleupon'],
			'Telegram' : ['telegram'],
			'Tumblr' : ['tumblr', 'tumblr-square'],
			'VK' : ['vk'],
			'Weibo' : ['weibo'],
			'WhatsApp' : ['whatsapp'],
			'WordPress' : ['wordpress'],
			'Xing' : ['xing', 'xing-square'],
			'Delicious' : ['delicious'],
			'Dribbble' : ['dribbble']
		}
		
		jQuery.each(labelList, function(key, value){
			if(jQuery.inArray(el.atts['icon'], value) != -1){
				el.atts['icon_label'] = key;
			}
		});
	}
}

// Render for Splash
function pagelayer_render_pl_splash(el){ var jEle = el.$;
	console.log(el.$.find('.pagelayer-splash-container'));
	
	if(el.atts['display'] == 'once'){
		
		if (!sessionStorage.isVisited) {
			sessionStorage.isVisited = 'true'
			jQuery(function() {
				el.$.find('.pagelayer-splash-container').delay(5000).show();
			});
		}
	}else{
		jQuery(function() {
			el.$.find('.pagelayer-splash-container').delay(5000).show();
		});
	}
	
	el.$.find('.pagelayer-splash-close').on('click', function(e){
		alert(e);
		jEle.find('.pagelayer-splash-container').delay(5000).hide();;
	});
	
	if(jEle.attr('pagelayer-a-modal_style') == 'custom'){
		jEle.find('.pagelayer-splash-container').css({'background': jEle.attr('pagelayer-a-modal_shadow_color'), 'color': jEle.attr('pagelayer-a-modal_content_color')});
	}else{
		jEle.find('.pagelayer-splash-container').css({'background': '', 'color': ''});
	}
	
	jEle.find('.pagelayer-splash-container').removeClass().addClass('pagelayer-splash-container pagelayer-splash-'+jEle.attr('pagelayer-a-modal_style'));
}

// Render the countdown
function pagelayer_sc_render_pl_countdown(el){ var jEle = el.$;
	
	if(!pagelayer_empty(jEle.attr('pagelayer-a-date'))){
		
		var x = setInterval(function() {
			
			var countDownDate = new Date(jEle.attr('pagelayer-a-date')).getTime();
	
		 // Get todays date and time
			var now = new Date().getTime();
			
			// Find the distance between now and the count down date
			var distance = countDownDate - now;
			
			// Time calculations for days, hours, minutes and seconds
			var days = Math.floor(distance / (1000 * 60 * 60 * 24));
			var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
			var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
			var seconds = Math.floor((distance % (1000 * 60)) / 1000);
			
			//console.log(days + "d " + hours + "h " + minutes + "m " + seconds + "s ");
			
			 // Output the result in an element with id="demo"
			//jEle.find('.pagelayer-countdown-container').html(days + "d " + hours + "h " + minutes + "m " + seconds + "s ");
			
			jEle.find('.pagelayer-countdown-container .pagelayer-days-count').html(days);
			jEle.find('.pagelayer-countdown-container .pagelayer-hours-count').html(hours);
			jEle.find('.pagelayer-countdown-container .pagelayer-minutes-count').html(minutes);
			jEle.find('.pagelayer-countdown-container .pagelayer-seconds-count').html(seconds);
			
			jEle.find('.pagelayer-countdown-container .pagelayer-count').css('font-size', jEle.attr('pagelayer-a-digits_font_size')+'px');
			
			jEle.find('.pagelayer-countdown-container .pagelayer-countdown-item').css({'width': jEle.attr('pagelayer-a-blocks_size')+'px', 'height': jEle.attr('pagelayer-a-blocks_size')+'px', 'background': jEle.attr('pagelayer-a-block_color')});
	
			jEle.find('.pagelayer-countdown-container .pagelayer-countdown-name').css('font-size', jEle.attr('pagelayer-a-labels_font_size')+'px');
			
			// If the count down is over, write some text 
			if (distance < 0) {
				clearInterval(x);
				jEle.find('.pagelayer-countdown-container').html("EXPIRED");
			}
		}, 1000);
	}
	
	jEle.find('.pagelayer-countdown-container center').css({'border-spacing': jEle.attr('pagelayer-a-blocks_space')+'px 0', 'color': jEle.attr('pagelayer-a-font_color')});
}

// Render the chart
function pagelayer_sc_render_pl_chart(el){ var jEle = el.$;
	
}

// Render the Primary menu
function pagelayer_render_pl_wp_menu(el){
	jQuery.ajax({
		url: pagelayer_ajax_url+'?action=pagelayer_fetch_primary_menu',
		type: 'post',
		success: function(data) {
			//console.log(data);
			el.$.find('.pagelayer-wp-menu-container').html(data);
		}
	});
}

// Render the wp custom menus
function pagelayer_sc_render_pl_wp_custom_menu(el){ var jEle = el.$;
	
	var params = {
		title: jEle.attr('pagelayer-a-title'),
		nav_menu: jEle.attr('pagelayer-a-nav_menu')
	};
	
	var wp_custom_menu = jQuery.ajax({
		url: pagelayer_ajax_url+'?action=pagelayer_fetch_wp_custom_menu',
		type: 'POST',
		data: params,
		async: false
	}).responseText;
	
	jEle.find('.pagelayer-wp-custom-menu-container').html(wp_custom_menu);
	
}

// Render the wp posts grid
function pagelayer_sc_render_pl_wp_posts_grid(el){ var jEle = el.$;
	
	if(jEle.attr('pagelayer-a-show_featured_image') == 'checked'){
		show_featured = true;
	}else{
		show_featured = false;
	}
	
	if(jEle.attr('pagelayer-a-show_date_comments') == 'checked'){
		show_date_comments = true;
	}else{
		show_date_comments = false;
	}
	
	var params = {
		numberposts : jEle.attr('pagelayer-a-posts_per_page'),
		order : jEle.attr('pagelayer-a-posts_order'),
		show_img : show_featured,
		img_size : jEle.attr('pagelayer-a-image_size'),
		title_tag : jEle.attr('pagelayer-a-title_tag'),
		show_meta : show_date_comments,
		show_content : jEle.attr('pagelayer-a-show_content'),
		short_content_length : ('pagelayer-a-short_content_length')
	};
	
	var posts_grid = jQuery.ajax({
		url: pagelayer_ajax_url+'?action=pagelayer_fetch_wp_posts_grid',
		type: 'POST',
		data: params,
		async: false
	}).responseText;
	
	jEle.find('.pagelayer-wp-posts-grid-container').html(posts_grid);
	
	jEle.find('.pagelayer-wp-posts-grid-container').removeClass().addClass('pagelayer-wp-posts-grid-container pagelayer-grid-columns-'+jEle.attr('pagelayer-a-columns'));
	
}

// Render the wp posts slider
function pagelayer_sc_render_pl_wp_posts_slider(el){ var jEle = el.$;
	
	var params = {
		posts_count : jEle.attr('pagelayer-a-posts_count'),
		sort_order : jEle.attr('pagelayer-a-sort_order'),
		img_size : jEle.attr('pagelayer-a-image_size'),
		title_tag : jEle.attr('pagelayer-a-title_tag'),
		show_content : jEle.attr('pagelayer-a-show_content'),
		short_content_length : jEle.attr('pagelayer-a-short_content_length'),
		post_type : jEle.attr('pagelayer-a-post_type'),
		category : jEle.attr('pagelayer-a-category'),
		tag : jEle.attr('pagelayer-a-tag'),
		order_by : jEle.attr('pagelayer-a-order_by')
	};
	
	var posts_slider = jQuery.ajax({
		url: pagelayer_ajax_url+'?action=pagelayer_fetch_wp_posts_slider',
		type: 'POST',
		data: params,
		async: false
	}).responseText;
	
	jEle.find('.pagelayer-wp-posts-slider-ul').empty().html(posts_slider);
	
	var smooth_height, show_pager, pause_on_hover;
	
	if(jEle.attr('pagelayer-a-smooth_height') == 'checked'){
		smooth_height = true;
	}else{
		smooth_height = false;
	}
	
	if(jEle.attr('pagelayer-a-pause_on_hover') == 'checked'){
		pause_on_hover = true;
	}else{
		pause_on_hover = false;
	}
	
	jEle.find('.pagelayer-wp-posts-slider-ul').slippry({
	  // general elements & wrapper
	  auto: true,
	  elements: '.pagelayer-posts-slider-section',
	  slippryWrapper: '<div class="pagelayer-imgsl-box pagelayer-wp-posts-slider-ul" />',
	  adaptiveHeight: smooth_height, // height of the sliders adapts to current slide
	  useCSS: true, // true, false -> fallback to js if no browser support
	  autoHover: false,
	  transition: jEle.attr('pagelayer-a-animation'),
	  captions: false,
	  pause: jEle.attr('pagelayer-a-slideshow_speed'),
	  autoHover: pause_on_hover
	});
	
}

// Render the pages
function pagelayer_sc_render_pl_wp_pages(el){ var jEle = el.$;
	
	var params = {
		sortby: jEle.attr('pagelayer-a-sortby'),
		exclude: jEle.attr('pagelayer-a-exclude')
	}
	
	var wp_pages = jQuery.ajax({
		url: pagelayer_ajax_url+'?action=pagelayer_fetch_wp_pages',
		type: 'POST',
		data: params,
		async: false
	}).responseText;
	
	jEle.find('.pagelayer-wp-pages-title').html(jEle.attr('pagelayer-a-title'));
	
	jEle.find('.pagelayer-wp-pages').html(wp_pages);
	
}

// Render the wp posts
function pagelayer_sc_render_pl_wp_posts(el){ var jEle = el.$;
	
	var show_date;
	
	if(jEle.attr('pagelayer-a-show_date') == 'checked'){
		show_date = 1;
	}else{
		show_date = 0;
	}
	
	var params = {
		title : jEle.attr('pagelayer-a-title'),
		posts_count : jEle.attr('pagelayer-a-number'),
		show_date : show_date
	};
	
	var wp_posts = jQuery.ajax({
		url: pagelayer_ajax_url+'?action=pagelayer_fetch_wp_posts',
		type: 'POST',
		data: params,
		async: false
	}).responseText;
	
	jEle.find('.pagelayer-wp-posts-title').html(wp_posts);
}

// Render the wp categories
function pagelayer_sc_render_pl_wp_categories(el){ var jEle = el.$;
	
	var show_count, show_hierarchy;
	
	if(jEle.attr('pagelayer-a-dropdown') == 'checked'){
		dropdown = 1;
	}else{
		dropdown = 0;
	}
	
	if(jEle.attr('pagelayer-a-count') == 'checked'){
		post_count = 1;
	}else{
		post_count = 0;
	}
	
	if(jEle.attr('pagelayer-a-hierarchy') == 'checked'){
		show_hierarchy = 1;
	}else{
		show_hierarchy = 0;
	}
	
	var params = {
		title : jEle.attr('pagelayer-a-title'),
		show_count : post_count,
		show_hierarchy: show_hierarchy,
		dropdown: dropdown
	};
	
	var wp_categories = jQuery.ajax({
		url: pagelayer_ajax_url+'?action=pagelayer_fetch_wp_categories',
		type: 'POST',
		data: params,
		async: false
	}).responseText;
	
	//jEle.find('.pagelayer-wp-categories-title').html(jEle.attr('pagelayer-a-title'));
	
	jEle.find('.pagelayer-wp-categories-section').html(wp_categories);
}

// Render the wp calendar
function pagelayer_sc_render_pl_wp_calendar(el){ var jEle = el.$;
	
	var params = {
		title : jEle.attr('pagelayer-a-title')
	};
	
	var wp_calendar = jQuery.ajax({
		url: pagelayer_ajax_url+'?action=pagelayer_fetch_wp_calendar',
		type: 'POST',
		data: params,
		async: false
	}).responseText;
	//console.log(wp_calendar);
	jEle.find('.pagelayer-wp-calendar-container').html(wp_calendar);
	
}
//render recent comments
function pagelayer_sc_render_pl_wp_comments(el){ var jEle = el.$;
	
	var title = ''+jEle.attr('pagelayer-a-title')+'';
	var pagelayerajaxurl = pagelayer_ajax_url+'?action=pagelayer_recent_comments';
	
	//show title for recent comments
	jEle.find('.pagelayer-recent-comments-title').empty().text(title);
	
	//Ajax call for fetching recent comments
	jQuery.ajax({
		type: "POST",
		url: pagelayerajaxurl,
		data: { "num_comments" : jEle.attr('pagelayer-a-number') },
		success: function(response){
			 var obj = jQuery.parseJSON(response);
			if(obj['error']){
				alert(obj['error']);
			}else{
				if(!pagelayer_empty(obj)){
					var html_data = '';	
					for(x in obj){						
					html_data += '<li class="pagelayer-highlight-comments">'+
							'<span class="pagelayer-comment-author"><a href="'+obj[x].author_url+'"'+
							' rel="external nofollow" class="pagelayer-author-url">'+obj[x].author+'</a>'+
							'</span> on '+
							'<span class="pagelayer-comment-page"><a href="'+obj[x].link+'"'+
							' rel="external nofollow" class="pagelayer-page-url" >'+obj[x].title+'</a></span>'+
						'</li>';
					}
					jEle.find('.pagelayer-recent-comments-ul').empty().html(html_data);
				}
			}
		}
	});

}

//archives
function pagelayer_sc_render_pl_wp_archives(el){ var jEle = el.$;
	//Button Text Rendering
	var title = ''+jEle.attr('pagelayer-a-title')+'';
	var dropdown = 0;
	var count = 0;
	
	if(jEle.attr('pagelayer-a-dropdown') == 'checked'){
		dropdown = 1;
	}
	
	if(jEle.attr('pagelayer-a-count') == 'checked'){
		count = 1;
	}
	
	//show title for recent comments
	jEle.find('.pagelayer-wp-archives-title').empty().text(title);
	
	var pagelayerajaxurl = pagelayer_ajax_url+'?action=pagelayer_wp_archives';
	
	//Ajax call for fetching recent comments
	jQuery.ajax({
		type: "POST",
		url: pagelayerajaxurl,
		data: {"dropdown_options": ''+dropdown+'', "archives_count": ''+count+'' },
		success: function(response){
			if(!pagelayer_empty(response)){
				var html_data;
				if(!pagelayer_empty(dropdown)){
					html_data = '<select class="pagelayer-select-archives">';
					html_data += response;
					html_data += '</select>';					
				}else{
					html_data = '<ul class="pagelayer-list-archives">';
					html_data += response;
					html_data += '</ul>';
				}
				jEle.find('.pagelayer-wp-archives-option').empty().html(html_data);
			} 
		}
	});
}

//render tags
function pagelayer_sc_render_pl_wp_tags(el){ var jEle = el.$;
	var title = ''+jEle.attr('pagelayer-a-title')+'';
	var type = ''+jEle.attr('pagelayer-a-taxonomy')+'';
	
	//show title for recent comments
	jEle.find('.pagelayer-wp-tags-title').empty().text(title);

	var pagelayerajaxurl = pagelayer_ajax_url+'?action=pagelayer_wp_tags';
	
	//Ajax call for fetching recent comments
	jQuery.ajax({
		type: "POST",
		url: pagelayerajaxurl,
		data: {"type": type },
		success: function(response){
			if(!pagelayer_empty(response)){
				jEle.find('.pagelayer-wp-tags-option').empty().html(response);
			} 
		}
	});
}

//render tags
function pagelayer_sc_render_pl_wp_search(el){ var jEle = el.$;
	var title = ''+jEle.attr('pagelayer-a-title')+'';
	
	//show title for recent comments
	jEle.find('.pagelayer-wp-search-title').empty().text(title);
	
	//Ajax call for fetching recent comments
	jQuery.ajax({
		type: "POST",
		url: pagelayer_ajax_url+'?action=pagelayer_wp_search',
		success: function(response){
			if(!pagelayer_empty(response)){
				jEle.find('.pagelayer-wp-search-option').empty().html(response);
			} 
		}
	});
}

//render tags
function pagelayer_sc_render_pl_wp_rss(el){ var jEle = el.$;
	var title = '';
	var items = ''+jEle.attr('pagelayer-a-items')+'';
	var url = ''+jEle.attr('pagelayer-a-url')+'';
	var summary, author, date = 0;
	
	if(jEle.attr('pagelayer-a-show_summary') == 'checked'){
		summary = 1;
	}
	if(jEle.attr('pagelayer-a-show_author') == 'checked'){
		author = 1;
	}
	if(jEle.attr('pagelayer-a-show_date') == 'checked'){
		date = 1;
	}
	if(!pagelayer_empty(jEle.attr('pagelayer-a-title'))){
		title = ''+jEle.attr('pagelayer-a-title')+'';
	}
	
	//Ajax call for fetching recent comments
	jQuery.ajax({
		type: "POST",
		url: pagelayer_ajax_url+'?action=pagelayer_wp_rss',
		data: {"num_items": items, "URL" : url, "summary" : summary, "author" : author, "date" : date, "title": title },
		success: function(response){
			if(!pagelayer_empty(response)){
				jEle.find('.pagelayer-wp-rss-option').empty().html(response);
			} 
		}
	});
}

//render tags
function pagelayer_sc_render_pl_wp_meta(el){ var jEle = el.$;
	title = '';
	if(!pagelayer_empty(jEle.attr('pagelayer-a-title'))){
		title = ''+jEle.attr('pagelayer-a-title')+'';
	}
	
	//Ajax call for fetching recent comments
	jQuery.ajax({
		type: "POST",
		url: pagelayer_ajax_url+'?action=pagelayer_wp_meta',
		data: { "title": title },
		success: function(response){
			if(!pagelayer_empty(response)){
				jEle.find('.pagelayer-wp-meta-option').empty().html(response);
			} 
		}
	});
}