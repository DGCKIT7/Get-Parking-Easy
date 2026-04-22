import React from "react";
import { StyleSheet } from "react-native";
import Modal from "react-native-modal";
import { CustomIcon } from "../";
import { StyledView, StyledCloseButton } from "./style";

const ModalComponent = ({
  children,
  modalOpen,
  setModalOpen,
  closeButtonRight,
  viewAlign,
}) => {
  return (
    <Modal isVisible={modalOpen}>
      <StyledView align={viewAlign}>
        <StyledCloseButton
          style={styles.closeButton}
          onPress={() => {
            setModalOpen(false);
          }}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 15 }}
          right={closeButtonRight}
        >
          <CustomIcon name="close" height={12} width={12} />
        </StyledCloseButton>
        {children}
      </StyledView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  closeButton: {
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});

export default ModalComponent;
