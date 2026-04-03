package com.example.bookshop.exception;

import lombok.Getter;

@Getter
public enum ErrorCode {
    INVALID_PASSWORD(1002, "Mật khẩu phải có ít nhất 8 kí tự!"),
    CATEGORY_EXISTED(1002, "Danh mục đã tồn tại!"),
    UNCATEGORIZED_EXCEPTION(1001, "Uncategorized exception!"),
    INVALID_KEY(1001, "Uncategorized exception!"),
    INPUT_REQUIRED(1003, "Không được để trống!"),
    CATEGORY_NOT_EXISTED(1005, "Danh mục không tồn tại!"),
    USER_NOT_EXISTED(1005, "Người dùng không tồn tại!"),
    OUT_OF_STOCK(1005, "Sản phẩm không còn đủ hàng!"),
    ADDRESS_NOT_EXISTED(1005, "Người dùng không tồn tại!"),
    REVIEW_NOT_EXISTED(1005, "Đánh giá không tồn tại!"),
    EMAIL_INVALID(1005, "Email không tồn tại!"),
    USER_EXISTED(1005, "Người dùng đã tồn tại!"),
    BOOK_IN_ORDER(1005, "Sách đang có đơn hàng, không thể xóa"),
    HAS_REVIEWED(1005, "Bạn đã đánh giá sản phẩm này"),
    PUBLISHER_NOT_EXISTED(1005, "Nhà xuất bản không tồn tại!"),
    ORDER_NOT_FOUND(1005, "Đơn hàng không tồn tại!"),
    PUBLISHER_EXISTED(1002, "Nhà xuất bản đã tồn tại!"),
    BOOK_EXISTED(1002, "Sách đã tồn tại"),
    UNAUTHENTICATED(1006, "Unauthenticated"),
    INCORRECT_PASSWORD(1007, "Mật khẩu không chính xác"),
    NOT_CANCEL(1007, "Không thể hủy đơn hàng"),
    INVALID_STATUS(1007, "Thay đổi trạng thái không thành công"),
    CART_EMPTY(1007, "Chưa chọn sản phẩm"),
    BOOK_NOT_EXISTED(1005, "Sách không tồn tại");
    ErrorCode(int code, String message) {
        this.code = code;
        this.message = message;
    }
    
    private int code;
    private String message;
}