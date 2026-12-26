module.exports = function(grunt) {

	// Project configuration.
	grunt.initConfig({
		pkg: grunt.file.readJSON('package.json'),
		uglify: {
			main: {
				src: 'js/<%= pkg.assets.js %>.js',
				dest: 'js/<%= pkg.assets.js %>.min.js'
			}
		},
		banner: '/*!\n' +
			' * <%= pkg.title %> v<%= pkg.version %> (<%= pkg.homepage %>)\n' +
			' * Copyright <%= grunt.template.today("yyyy") %> <%= pkg.author %>\n' +
			' */\n',
		usebanner: {
			dist: {
				options: {
					position: 'top',
					banner: '<%= banner %>'
				},
				files: {
					src: [
						'css/<%= pkg.assets.css %>.css',
						'css/<%= pkg.assets.css %>.min.css',
						'js/<%= pkg.assets.js %>.min.js'
					]
				}
			}
		},
		watch: {
			scripts: {
				files: ['js/<%= pkg.assets.js %>.js'],
				tasks: ['uglify'],
				options: {
					spawn: false,
				},
			},
		},
	});

	// Load the plugins.
	grunt.loadNpmTasks('grunt-contrib-uglify');
	grunt.loadNpmTasks('grunt-banner');
	grunt.loadNpmTasks('grunt-contrib-watch');

	// Default task(s).
	grunt.registerTask('default', ['uglify', 'usebanner']);

};