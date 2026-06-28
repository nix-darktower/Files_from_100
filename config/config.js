/* config/config.js */
let config = {
	address: "0.0.0.0",
	port: 8080,
	basePath: "/",
	ipWhitelist: [],
	language: "en",
	locale: "en-US",
	timeFormat: 24,
	units: "imperial",

electronOptions: {
	fullscreen: false,
	width: 1280,
	height: 720
	},

	modules:
	[
		{
			module: "alert"
		},
		{
			module: "updatenotification",
			position: "top_bar"
		},
		{
			module: "clock",
			position: "top_left",
			config: {
				displayType: "digital",
				timeFormat: 24,
				displaySeconds: false,
				showWeek: false
			}
		},
		{
			module: "MMM-Wallpaper",
			position: "fullscreen_below",
			config: {
				source: "bing",
				fillRegion: true,
				caption: false,
				fadeEdges: false,
				size: "cover",
				filter: "brightness(0.75)",
				updateInterval: 60 * 60 * 1000,
				slideInterval: 5 * 60 * 1000
			}
		},
		{
			module: "MMM-Simple",
			position: "fullscreen_below",
			config: {
				text: "Hello from MMM-Simple"
			}
		},
		{
			module: "MMM-Todoist",
			position: "top_left",
			header: "Todoist",
			config: {
				accessToken: "dfc557b6c29b860a3dac4b1bbd6fb9174c70c60f",
				maximumEntries: 10,
				updateInterval: 10 * 60 * 1000,
				fade: false,
				displayTasksWithinDays: 0,
				displayTasksWithoutDue: false
			}
		},
		{
			module: "MMM-OneCallWeather",
			position: "bottom_left",
			header: "Weather in San Antonio",
			config: {
				latitude: "29.537060",
				longitude: "-98.494423",
				apikey: "d8adabacd1cf8c61de5b03a6a02efa0c",
				iconset: "9a",
				iconsetFormat: "svg",
				showHumidity: false,
				showWindDirection: false,
				tableClass: "xsmall"
			}
		},

/*    {
      module: "MMM-iHaveBeenThere",
      position: "middle_center",
      config: {
        title: "Places We've Been",
        home_desc: "San Antonio",
        home_lat: 29.4241,
        home_lon: -98.4936,

        displayDesc: true,
        AnimationEnabled: false,

        zoomLevel: 1.0,
        zoomLongitude: -30,
        zoomLatitude: 20,

        away_desc: [
          "Seattle",
          "Paris",
          "Bangkok",
          "Portland"
        ],
        away_lat: [
          47.6062,
          48.8588,
          13.7563,
          45.5122
        ],
        away_lon: [
          -122.3321,
          2.2069,
          100.5018,
          -122.6587
        ],
        trip: [
          false,
          true,
          false,
          false
        ],

        colorCountries: "#666666",
        colorCountryBorders: "#999999",
        colorTargetPoints: "#ffffff",
        colorPlaneLine: "#00ffff",
        colorLegendBorder: "#888888",
        colorLegendFont: "#ffffff",
        colorTitleFont: "#ffffff"
      }
    },
*/
/*
    {
      module: "newsfeed",
      position: "top_left",
      config: {
        feeds: [
          {
            title: "BBC News",
            url: "http://feeds.bbci.co.uk/news/rss.xml"
          }
        ],
        showSourceTitle: true,
        showPublishDate: true,
        wrapTitle: true,
        wrapDescription: true
      }
    },
*/
/*
    {
      module: "compliments",
      position: "lower_third",
      config: {}
    },
*/
/*
    {
      module: "helloworld",
      position: "lower_third",
      config: {
        text: "Hello world!"
      }
    },
*/
		{
			module: "calendar",
			header: "Calendar",
			position: "bottom_bar",
			config: {
				maximumEntries: 10,
				maximumNumberOfDays: 30,
				displaySymbol: true,
				showLocation: false,
				showCW: false,
				calendars: [
				{
					symbol: "calendar-check",
					url: "https://calendar.google.com/calendar/ical/nandgcalendar%40gmail.com/private-7cf9cb939dac3f00ca63faf8756acd03/basic.ics",
					name: "main",
					color: "skyblue",          // optional
					broadcastPastEvents: true  // optional but useful
				}
				]
			}
			},

		/* MMM-CalendarExt3 */
		{
			module: "MMM-CalendarExt3",
			position: "top_right",
			title: "Calendar",
			config: {
				mode: "month",
				instanceId: "basicCalendar",
				calendarSet: ["main"],
				monthIndex: 0,
				firstDayOfWeek: 0,
				cellDateOptions: { day: "numeric" },
				maxEventLines: { 0: 4, 5: 3 }
			}
		},

		/* MMM-Pages */
		{
			module: "MMM-pages",
			config: {
				timings: { default: 0 },
				modules: [
					["MMM-Wallpaper", "clock", "MMM-Todoist", "MMM-OneCallWeather", "MMM-CalendarExt3"], // page 0
					["MMM-Simple"], // page 1 Eventual Shopping List
					[""], // page 2 Eventual House List
					[""], // page 3 Eventual To-see List
/*
					["MMM-Simple"], // page 2 Eventual House List
					["MMM-Wallpaper"], // page 3 Eventual To-see List
*/
					["MMM-Todoist-Touch"]  // page 4 Eventual Been There List
					],
				fixed: [ "MMM-page-indicator", "alert", "updatenotification" ],
				animationTime: 1000,
				homePage: 0
			}
		},

		/* MMM-Page-Indicator */
		{
		module: "MMM-page-indicator",
		position: "bottom_bar",
		config: {
			pages: 5,
			activeBright: true,
			inactiveDimmed: true,
			inactiveHollow: false
			}
		}

/* Development Todoist Page */
/*	{
		module: "MMM-Todoist-Touch", // or MMM-Todoist if you keep the old name
		position: "top_center",
		header: "Todoist",
		config: {
			accessToken: "dfc557b6c29b860a3dac4b1bbd6fb9174c70c60f",
			maximumEntries: 10,
			updateInterval: 10 * 60 * 10000,
			fade: false,
			displayTasksWithinDays: 0,
			displayTasksWithoutDue: false
		}
	}
*/
	]
};

/*************** DO NOT EDIT THE LINE BELOW ***************/
if (typeof module !== "undefined") { module.exports = config; }
