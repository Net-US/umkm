(function () {
    "use strict";
    $(document).ready(function () {
        // Default options based on system preference
        const systemDark = window.matchMedia(
            "(prefers-color-scheme: dark)"
        ).matches;

        var currentOptions = {
            themeMode: "system",
            headerStyle: systemDark ? "header-dark" : "header-light",
            sidebarStyle: systemDark ? "sidebar-dark" : "sidebar-light",
            contentStyle: systemDark ? "content-dark" : "content-light",
            settingsModified: false,
        };

        function getOptions() {
            return JSON.parse(localStorage.getItem("themeOptions"));
        }

        function setOptions(options) {
            localStorage.setItem("themeOptions", JSON.stringify(options));
            currentOptions = options;
            $(".settings-badge").css(
                "opacity",
                options.settingsModified ? "1" : "0"
            );
        }

        function initializeOptions() {
            const savedOptions = getOptions();
            if (savedOptions) {
                currentOptions = savedOptions;
            }
            applyThemeSettings();
        }

        function applyThemeSettings() {
            // Apply theme mode
            const html = document.documentElement;
            const isDark =
                currentOptions.themeMode === "dark" ||
                (currentOptions.themeMode === "system" &&
                    window.matchMedia("(prefers-color-scheme: dark)").matches);

            if (isDark) {
                html.classList.add("is_dark");
                $(".right-sidebar").removeClass("is_dark");
                currentOptions.headerStyle = "header-dark";
                currentOptions.sidebarStyle = "sidebar-dark";
                currentOptions.contentStyle = "content-dark";
            } else {
                html.classList.remove("is_dark");
                currentOptions.headerStyle = "header-light";
                currentOptions.sidebarStyle = "sidebar-light";
                currentOptions.contentStyle = "content-light";
            }

            // Apply header, sidebar styles
            $("body")
                .removeClass((i, c) =>
                    (c.match(/(^|\s)(header|sidebar)-\S+/g) || []).join(" ")
                )
                .addClass(currentOptions.headerStyle)
                .addClass(currentOptions.sidebarStyle);
            updateActiveStates();
        }

        function updateActiveStates() {
            $(".theme-option, .style-option").removeClass("active");
            $(
                `.theme-option[data-theme="${currentOptions.themeMode}"]`
            ).addClass("active");
            $(
                `.style-option[data-style="${currentOptions.headerStyle}"]`
            ).addClass("active");
            $(
                `.style-option[data-style="${currentOptions.sidebarStyle}"]`
            ).addClass("active");
            $(
                `.style-option[data-style="${currentOptions.contentStyle}"]`
            ).addClass("active");
        }

        // Initialize
        initializeOptions();

        // Theme mode selection
        $(".theme-option").on("click", function () {
            currentOptions.themeMode = $(this).data("theme");
            currentOptions.settingsModified = true;
            setOptions(currentOptions);
            applyThemeSettings();
        });

        // Header style selection
        $('.style-option[data-style^="header"]').on("click", function () {
            currentOptions.headerStyle = $(this).data("style");
            currentOptions.settingsModified = true;
            setOptions(currentOptions);
            $("body")
                .removeClass((i, c) =>
                    (c.match(/(^|\s)header-\S+/g) || []).join(" ")
                )
                .addClass(currentOptions.headerStyle);
            updateActiveStates();
        });

        // Sidebar style selection
        $('.style-option[data-style^="sidebar"]').on("click", function () {
            currentOptions.sidebarStyle = $(this).data("style");
            currentOptions.settingsModified = true;
            setOptions(currentOptions);
            $("body")
                .removeClass((i, c) =>
                    (c.match(/(^|\s)sidebar-\S+/g) || []).join(" ")
                )
                .addClass(currentOptions.sidebarStyle);
            updateActiveStates();
        });

        // Content style selection
        $('.style-option[data-style^="content"]').on("click", function () {
            currentOptions.contentStyle = $(this).data("style");
            currentOptions.settingsModified = true;
            setOptions(currentOptions);

            const html = document.documentElement;
            if (currentOptions.contentStyle.includes("dark")) {
                html.classList.add("is_dark");
            } else {
                html.classList.remove("is_dark");
            }

            updateActiveStates();
        });

        // Reset to system defaults
        $("#reset-settings").click(function () {
            const systemDark = window.matchMedia(
                "(prefers-color-scheme: dark)"
            ).matches;
            currentOptions = {
                themeMode: "system",
                headerStyle: systemDark ? "header-dark" : "header-light",
                sidebarStyle: systemDark ? "sidebar-dark" : "sidebar-light",
                settingsModified: false,
            };
            setOptions(currentOptions);
            applyThemeSettings();
        });

        // Toggle settings panel
        $('[data-toggle="right-sidebar"]').on("click", function () {
            $(".right-sidebar").addClass("right-sidebar-visible");
        });

        $('[data-toggle="right-sidebar-close"]').on("click", function () {
            $(".right-sidebar").removeClass("right-sidebar-visible");
        });

        // Watch for system theme changes
        window
            .matchMedia("(prefers-color-scheme: dark)")
            .addEventListener("change", (e) => {
                if (currentOptions.themeMode === "system") {
                    applyThemeSettings();
                }
            });
    });
})();
