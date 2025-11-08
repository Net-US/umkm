document.addEventListener("DOMContentLoaded", function () {

    // Initialize Select2
    $(".select2").select2({
        width: "100%",
        placeholder: $(this).data("placeholder"),
        dropdownParent: $("#bulkUploadModal"),
    });

    // Handle update image modal
    $(document).on("click", '[data-action="update-image"]', function () {
        const bukuId = $(this).data("id");
        const form = $("#editJmlBukuForm");
        form.attr("action", form.attr("action").replace("__ID__", bukuId));
        $("#editJmlBukuModal").modal("show");
    });

    // Bulk upload modal
    $('[data-action="bulk-upload"]').click(function () {
        $("#bulkUploadModal").modal("show");
    });

    // Preview bulk images and generate form rows
    $('input[name="bulk_images[]"]').change(function () {
        const files = this.files;
        const previewContainer = $("#imagePreviewsContainer");
        const tableBody = $("#booksTableBody");

        previewContainer.empty();
        tableBody.empty();

        if (files && files.length > 0) {
            $("#fileCountBadge").text(
                files.length + " file" + (files.length > 1 ? "s" : "")
            );
            $("#previewCount").text(
                files.length + " item" + (files.length > 1 ? "s" : "")
            );

            Array.from(files).forEach((file, index) => {
                const reader = new FileReader();
                reader.onload = function (e) {
                    const fileName = file.name.replace(/\.[^/.]+$/, "");
                    const row = `
                        <tr class="fade-in">
                            <td class="text-center">
                                <input type="hidden" name="book_covers[]" value="${file.name}">
                                <img src="${e.target.result}" style="height: 50px; width: 40px; object-fit: contain; background: #f8f9fa;" class="rounded border">
                            </td>
                            <td>
                                <input type="text" name="book_isbns[]" class="form-control" placeholder="Masukkan ISBN">
                                <span class="text-danger error-text book_isbns_${index}_error"></span>
                            </td>
                            <td>
                                <input type="text" name="book_authors[]" class="form-control" placeholder="Nama pengarang">
                                <span class="text-danger error-text book_authors_${index}_error"></span>
                            </td>
                            <td>
                                <input type="text" name="book_titles[]" class="form-control" value="${fileName}" required>
                                <span class="text-danger error-text book_titles_${index}_error"></span>
                            </td>
                            <td>
                                <input type="number" name="book_quantities[]" class="form-control text-center" min="1" value="1" required>
                                <span class="text-danger error-text book_quantities_${index}_error"></span>
                            </td>
                            <td>
                                <input type="integer" name="book_timepublish[]" class="form-control" placeholder="Tahun Terbit">
                                <span class="text-danger error-text book_timepublish_${index}_error"></span>
                            </td>
                            <td>
                                <input type="text" name="book_publishers[]" class="form-control" placeholder="Nama penerbit">
                                <span class="text-danger error-text book_publishers_${index}_error"></span>
                            </td>
                        </tr>
                    `;
                    tableBody.append(row);
                };
                reader.readAsDataURL(file);
            });

            $(".step").removeClass("active");
            $('.step[data-step="2"]').addClass("active");
        }
    });

    // Dropzone functionality
    const dropzone = document.getElementById("bulkDropzone");
    const fileInput = dropzone.querySelector('input[type="file"]');
    const dropzoneContent = dropzone.querySelector(".dropzone-content");

    dropzone.addEventListener("click", function () {
        fileInput.click();
    });

    dropzone.addEventListener("dragover", function (e) {
        e.preventDefault();
        dropzone.classList.add("active");
    });

    dropzone.addEventListener("dragleave", function () {
        dropzone.classList.remove("active");
    });

    dropzone.addEventListener("drop", function (e) {
        e.preventDefault();
        dropzone.classList.remove("active");
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            fileInput.files = e.dataTransfer.files;
            $(fileInput).trigger("change");
        }
    });

    // Reset modal when closed
    $("#bulkUploadModal").on("hidden.bs.modal", function () {
        $(this).find("form")[0].reset();
        $(".bulk-image-previews").empty();
        $("#booksTableBody").empty();
        $(".error-text").text("");
        $(".is-invalid").removeClass("is-invalid");
        $(".step").removeClass("active");
        $('.step[data-step="1"]').addClass("active");
    });

    // Form submission with improved validation handling
    $(document).on("submit", "#bulkBookForm", function (e) {
        e.preventDefault();
        const form = $(this);
        const submitButton = form.find('button[type="submit"]');
        const originalText = submitButton.html();

        // Reset previous errors
        $(".error-text").text("");
        $(".is-invalid").removeClass("is-invalid");

        submitButton
            .prop("disabled", true)
            .html('<i class="fa fa-spinner fa-spin"></i> Memproses...');

        $.ajax({
            url: form.attr("action"),
            method: form.attr("method"),
            data: new FormData(this),
            processData: false,
            contentType: false,
            success: function (data) {
                if (data.status == 1) {
                    if (typeof Livewire !== "undefined") {
                        Livewire.emit("showAlert", {
                            type: "success",
                            message: data.message,
                        });
                    } else {
                        alert(data.message);
                    }

                    form.closest(".modal").modal("hide");

                    if (data.redirect) {
                        setTimeout(() => {
                            window.location.href = data.redirect;
                        }, 1500);
                    }
                } else {
                    // Handle non-validation errors
                    if (typeof Livewire !== "undefined") {
                        Livewire.emit("showAlert", {
                            type: "danger",
                            message: data.message,
                        });
                    } else {
                        alert(data.message || "Terjadi kesalahan");
                    }
                }
            },
            error: function (xhr) {
                submitButton.prop("disabled", false).html(originalText);

                if (xhr.status === 422) {
                    // Validation errors
                    const errors = xhr.responseJSON.errors;
                    Object.keys(errors).forEach((field) => {
                        // Handle array fields (e.g., book_titles.0)
                        if (field.includes(".")) {
                            const parts = field.split(".");
                            const fieldName = parts[0];
                            const index = parts[1];

                            const errorElement = $(
                                `.${fieldName}_${index}_error`
                            );
                            const inputElement = $(
                                `input[name="${fieldName}[]"]`
                            ).eq(index);

                            if (errorElement.length) {
                                errorElement.text(errors[field][0]);
                            }
                            if (inputElement.length) {
                                inputElement.addClass("is-invalid");
                            }
                        } else {
                            // Handle non-array fields
                            const errorElement = $(`.${field}_error`);
                            const inputElement = form.find(`[name="${field}"]`);

                            if (errorElement.length) {
                                errorElement.text(errors[field][0]);
                            }
                            if (inputElement.length) {
                                inputElement.addClass("is-invalid");
                            }
                        }
                    });
                } else {
                    // Other errors
                    alert(
                        xhr.responseJSON?.message ||
                            "Terjadi kesalahan saat memproses permintaan."
                    );
                }
            },
        });
    });
});
